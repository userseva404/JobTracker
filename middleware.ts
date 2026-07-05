import { NextResponse, type NextRequest } from "next/server";
import { createClientServer } from "utils/supabase/server";

export async function middleware(request: NextRequest) {
  // 1. Создаем базовый ответ
  const supabaseResponse = NextResponse.next({ request });

  // 2. Создаем клиента Supabase (именно здесь под капотом происходит магия обновления куки)
  const supabase = await createClientServer();

  // 3. Вызываем getUser().
  // ЭТО САМЫЙ ВАЖНЫЙ ШАГ. Если токен истек, именно этот вызов заставит код выше (setAll) обновить куки!
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 4. (Опционально) Защита маршрутов.
  // Если юзера нет, а он лезет в приватную часть - кидаем на главную.
  if (user && request.nextUrl.pathname.startsWith("/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    console.log("CLOSE");

    return NextResponse.redirect(url);
  }
  if (!user && !request.nextUrl.pathname.startsWith("/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Возвращаем ответ с обновленными (если нужно было) куками
  return supabaseResponse;
}

// Указываем, где запускать middleware (игнорируем статику и картинки)
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
