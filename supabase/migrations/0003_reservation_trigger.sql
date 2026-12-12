-- Auto-update inventory.reserved_quantity when reservations change
CREATE OR REPLACE FUNCTION public.sync_reserved_quantity()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.status = 'active' THEN
    UPDATE inventory
    SET reserved_quantity = reserved_quantity + NEW.quantity,
        updated_at = now()
    WHERE variant_id = NEW.variant_id;
    RETURN NEW;

  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.status = 'active' AND NEW.status IN ('released', 'fulfilled') THEN
      UPDATE inventory
      SET reserved_quantity = reserved_quantity - OLD.quantity,
          updated_at = now()
      WHERE variant_id = NEW.variant_id;
    END IF;
    RETURN NEW;

  ELSIF TG_OP = 'DELETE' AND OLD.status = 'active' THEN
    UPDATE inventory
    SET reserved_quantity = reserved_quantity - OLD.quantity,
        updated_at = now()
    WHERE variant_id = OLD.variant_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_sync_reservation
  AFTER INSERT OR UPDATE OR DELETE ON stock_reservations
  FOR EACH ROW EXECUTE FUNCTION public.sync_reserved_quantity();