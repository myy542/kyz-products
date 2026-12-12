-- Auto-create profile + assign customer role when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  customer_role_id UUID;
BEGIN
  INSERT INTO public.profiles (id, full_name, email, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Unnamed'),
    NEW.email,
    NEW.raw_user_meta_data->>'phone'
  );

  -- Assign customer role by default
  SELECT id INTO customer_role_id FROM public.roles WHERE role_name = 'customer';
  INSERT INTO public.user_roles (user_id, role_id)
  VALUES (NEW.id, customer_role_id);

  -- Create customer profile
  INSERT INTO public.customer_profiles (user_id, customer_type)
  VALUES (NEW.id, 'individual');

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();