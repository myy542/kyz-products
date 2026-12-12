-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_request_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_request_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotation_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE production_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE production_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE fulfillments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper: check if current user has a given role
CREATE OR REPLACE FUNCTION public.has_role(required_role TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles ur
    JOIN roles r ON r.id = ur.role_id
    WHERE ur.user_id = auth.uid() AND r.role_name = required_role
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Helper: any staff role
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles ur
    JOIN roles r ON r.id = ur.role_id
    WHERE ur.user_id = auth.uid()
      AND r.role_name IN ('admin', 'sales_staff', 'inventory_staff', 'production_staff')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- ============ PROFILES ============
CREATE POLICY "Users view own profile" ON profiles
  FOR SELECT USING (id = auth.uid() OR is_staff());

CREATE POLICY "Users update own profile" ON profiles
  FOR UPDATE USING (id = auth.uid());

-- ============ ROLES (read-only for all) ============
CREATE POLICY "Anyone authenticated can view roles" ON roles
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Users see own roles" ON user_roles
  FOR SELECT USING (user_id = auth.uid() OR is_staff());

-- ============ CUSTOMER PROFILES ============
CREATE POLICY "Users manage own customer profile" ON customer_profiles
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Staff view customer profiles" ON customer_profiles
  FOR SELECT USING (is_staff());

-- ============ PUBLIC CATALOG (public read) ============
CREATE POLICY "Public can view active categories" ON categories
  FOR SELECT USING (TRUE);

CREATE POLICY "Public can view active products" ON products
  FOR SELECT USING (is_active = TRUE OR is_staff());

CREATE POLICY "Public can view product images" ON product_images
  FOR SELECT USING (TRUE);

CREATE POLICY "Public can view active variants" ON product_variants
  FOR SELECT USING (is_active = TRUE OR is_staff());

CREATE POLICY "Public can view specifications" ON product_specifications
  FOR SELECT USING (TRUE);

-- Admin/inventory can modify catalog
CREATE POLICY "Admins manage categories" ON categories
  FOR ALL USING (has_role('admin'));

CREATE POLICY "Admins manage products" ON products
  FOR ALL USING (has_role('admin'));

CREATE POLICY "Admins manage images" ON product_images
  FOR ALL USING (has_role('admin'));

CREATE POLICY "Admins manage variants" ON product_variants
  FOR ALL USING (has_role('admin'));

CREATE POLICY "Admins manage specifications" ON product_specifications
  FOR ALL USING (has_role('admin'));

-- ============ CARTS ============
CREATE POLICY "Users manage own cart" ON carts
  FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Users manage own cart items" ON cart_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM carts c WHERE c.id = cart_id AND c.customer_id = auth.uid())
  );

-- ============ QUOTE REQUESTS ============
CREATE POLICY "Customers view own requests" ON quote_requests
  FOR SELECT USING (customer_id = auth.uid() OR is_staff());

CREATE POLICY "Customers create own requests" ON quote_requests
  FOR INSERT WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Staff update requests" ON quote_requests
  FOR UPDATE USING (is_staff());

CREATE POLICY "Request items visible to owner and staff" ON quote_request_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM quote_requests qr WHERE qr.id = request_id
            AND (qr.customer_id = auth.uid() OR is_staff()))
  );

CREATE POLICY "Customers add request items" ON quote_request_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM quote_requests qr WHERE qr.id = request_id
            AND qr.customer_id = auth.uid())
  );

CREATE POLICY "Custom files visible to owner and staff" ON custom_request_files
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM quote_request_items qri
      JOIN quote_requests qr ON qr.id = qri.request_id
      WHERE qri.id = request_item_id
        AND (qr.customer_id = auth.uid() OR is_staff())
    )
  );

-- ============ QUOTATIONS ============
CREATE POLICY "Customers see own quotations (sent+)" ON quotation_versions
  FOR SELECT USING (
    is_staff()
    OR (status IN ('sent', 'accepted', 'declined', 'expired')
        AND EXISTS (SELECT 1 FROM quote_requests qr WHERE qr.id = request_id
                    AND qr.customer_id = auth.uid()))
  );

CREATE POLICY "Sales staff manage quotations" ON quotation_versions
  FOR ALL USING (has_role('sales_staff') OR has_role('admin'));

CREATE POLICY "Quotation items visible alongside quotation" ON quotation_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM quotation_versions qv
      JOIN quote_requests qr ON qr.id = qv.request_id
      WHERE qv.id = quotation_id
        AND (qr.customer_id = auth.uid() OR is_staff())
    )
  );

CREATE POLICY "Sales staff manage quotation items" ON quotation_items
  FOR ALL USING (has_role('sales_staff') OR has_role('admin'));

-- ============ ORDERS ============
CREATE POLICY "Customers view own orders" ON orders
  FOR SELECT USING (customer_id = auth.uid() OR is_staff());

CREATE POLICY "Staff manage orders" ON orders
  FOR ALL USING (is_staff());

CREATE POLICY "Order items visible to owner and staff" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders o WHERE o.id = order_id
            AND (o.customer_id = auth.uid() OR is_staff()))
  );

CREATE POLICY "Staff manage order items" ON order_items
  FOR ALL USING (is_staff());

-- ============ INVENTORY ============
CREATE POLICY "Staff view inventory" ON inventory
  FOR SELECT USING (is_staff());

CREATE POLICY "Inventory staff manage inventory" ON inventory
  FOR ALL USING (has_role('inventory_staff') OR has_role('admin'));

CREATE POLICY "Staff view stock movements" ON stock_movements
  FOR SELECT USING (is_staff());

CREATE POLICY "Inventory staff manage movements" ON stock_movements
  FOR ALL USING (has_role('inventory_staff') OR has_role('admin'));

CREATE POLICY "Staff view reservations" ON stock_reservations
  FOR SELECT USING (is_staff());

CREATE POLICY "Sales staff manage reservations" ON stock_reservations
  FOR ALL USING (has_role('sales_staff') OR has_role('admin'));

-- ============ PRODUCTION ============
CREATE POLICY "Customers see own production jobs" ON production_jobs
  FOR SELECT USING (
    is_staff()
    OR EXISTS (
      SELECT 1 FROM order_items oi
      JOIN orders o ON o.id = oi.order_id
      WHERE oi.id = order_item_id AND o.customer_id = auth.uid()
    )
  );

CREATE POLICY "Production staff manage jobs" ON production_jobs
  FOR ALL USING (has_role('production_staff') OR has_role('admin'));

CREATE POLICY "Production updates follow job visibility" ON production_updates
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM production_jobs pj WHERE pj.id = production_job_id)
  );

CREATE POLICY "Production staff create updates" ON production_updates
  FOR INSERT WITH CHECK (has_role('production_staff') OR has_role('admin'));

-- ============ PAYMENTS ============
CREATE POLICY "Customers view own payments" ON payments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders o WHERE o.id = order_id
            AND (o.customer_id = auth.uid() OR is_staff()))
  );

CREATE POLICY "Sales staff manage payments" ON payments
  FOR ALL USING (has_role('sales_staff') OR has_role('admin'));

CREATE POLICY "Payment events visible to related order owner" ON payment_events
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM payments p
      JOIN orders o ON o.id = p.order_id
      WHERE p.id = payment_id
        AND (o.customer_id = auth.uid() OR is_staff())
    )
  );

-- ============ FULFILLMENTS ============
CREATE POLICY "Customers view own fulfillment" ON fulfillments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders o WHERE o.id = order_id
            AND (o.customer_id = auth.uid() OR is_staff()))
  );

CREATE POLICY "Staff manage fulfillments" ON fulfillments
  FOR ALL USING (is_staff());

-- ============ NOTIFICATIONS ============
CREATE POLICY "Users manage own notifications" ON notifications
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Staff create notifications" ON notifications
  FOR INSERT WITH CHECK (is_staff());

-- ============ AUDIT LOGS ============
CREATE POLICY "Admins view audit logs" ON audit_logs
  FOR SELECT USING (has_role('admin'));

CREATE POLICY "System inserts audit logs" ON audit_logs
  FOR INSERT WITH CHECK (TRUE);