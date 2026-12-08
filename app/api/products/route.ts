
import { supabase, supabaseAs } from "@/lib/supabase";
import { productSchema } from "@/schemas/product";

export const GET = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id");

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return Response.json(data);
};

export const POST = async (request: Request) => {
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
    .insert(product)
    .select()
    .single();

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return Response.json(data, { status: 201 });
};
