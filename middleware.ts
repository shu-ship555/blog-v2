// Vercel Routing Middleware
// サイト移行の準備中は、トップページ（移行の案内）以外をすべてトップページへリダイレクトする。
// 静的ファイル（_astro・img・font）と api（デプロイ用の cron）は対象外。
export const config = {
	matcher: ["/((?!_astro/|img/|font/|api/).*)"],
};

export default function middleware(request: Request): Response | undefined {
	const url = new URL(request.url);
	if (url.pathname === "/") {
		return; // トップページはそのまま表示する
	}

	return Response.redirect(new URL("/", url), 302);
}
