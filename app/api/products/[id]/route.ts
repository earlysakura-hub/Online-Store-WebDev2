
import { supabase, supabaseAs } from "@/lib/supabase";
import { productSchema } from "@/schemas/product";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export const GET = async (
  request: Request,
  { params }: RouteProps
) => {
  const { id } = await params;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id);

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  if (!data || data.length === 0) {
    return Response.json(
      { error: "Product not found." },
      { status: 404 }
    );
  }

  return Response.json(data[0]);
};

export const PUT = async (
  request: Request,
  { params }: RouteProps
) => {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader) {
    return Response.json(
      { error: "Please log in first." },
      { status: 401 }
    );
  }

  const db = supabaseAs(authHeader);

  const { data: admins, error: adminError } = await db
    .from("admins")
    .select("user_id");

  if (adminError || !admins || admins.length === 0) {
    return Response.json(
      { error: "Admin access required." },
      { status: 403 }
    );
  }

  const { id } = await params;
  const body = await request.json();
  const result = productSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 }
    );
  }

  const product = {
    ...result.data,
    release_date: result.data.release_date || null,
  };

  const { data, error } = await db
    .from("products")
    .update(product)
    .eq("id", id)
    .select();

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  if (!data || data.length === 0) {
    return Response.json(
      { error: "Product not found or access denied." },
      { status: 404 }
    );
  }

  return Response.json(data[0]);
};

export const DELETE = async (
  request: Request,
  { params }: RouteProps
) => {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader) {
    return Response.json(
      { error: "Please log in first." },
      { status: 401 }
    );
  }

  const db = supabaseAs(authHeader);

  const { data: admins, error: adminError } = await db
    .from("admins")
    .select("user_id");

  if (adminError || !admins || admins.length === 0) {
    return Response.json(
      { error: "Admin access required." },
      { status: 403 }
    );
  }

  const { id } = await params;

  const { data, error } = await db
    .from("products")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  if (!data || data.length === 0) {
    return Response.json(
      { error: "Product not found or access denied." },
      { status: 404 }
    );
  }

  return Response.json({ message: "Product deleted." });
};
