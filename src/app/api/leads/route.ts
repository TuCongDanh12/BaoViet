import { NextResponse } from "next/server";
import { validateLeadInput } from "@/lib/sanitize";
import { createSupabaseAnonClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu gửi lên không đúng định dạng." },
      { status: 400 }
    );
  }

  const validated = validateLeadInput(body);
  if (!validated.valid) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const supabase = createSupabaseAnonClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Hệ thống chưa kết nối cơ sở dữ liệu Supabase. Vui lòng cấu hình biến môi trường hoặc liên hệ trực tiếp qua SĐT/Zalo.",
      },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("leads").insert({
    full_name: validated.data.full_name,
    phone: validated.data.phone,
    birth_year: validated.data.birth_year,
    solution_interest: validated.data.solution_interest,
    preferred_advisor: validated.data.preferred_advisor,
    status: "new",
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        error: "Không thể lưu thông tin lúc này. Vui lòng thử lại hoặc liên hệ trực tiếp.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Đăng ký thành công! Tư vấn viên Nhóm Thiên Hoàng sẽ liên hệ gửi bảng minh họa sớm nhất.",
    },
    { status: 201 }
  );
}
