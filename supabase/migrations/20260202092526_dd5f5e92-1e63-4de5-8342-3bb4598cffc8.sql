-- Add filtering columns to products table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS fabric_type text,
ADD COLUMN IF NOT EXISTS style text,
ADD COLUMN IF NOT EXISTS color text;

-- Create index for faster filtering
CREATE INDEX IF NOT EXISTS idx_products_fabric_type ON public.products(fabric_type);
CREATE INDEX IF NOT EXISTS idx_products_style ON public.products(style);
CREATE INDEX IF NOT EXISTS idx_products_price ON public.products(price);