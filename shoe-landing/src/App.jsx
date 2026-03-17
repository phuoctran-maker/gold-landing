const featuredShoes = [
  {
    name: 'Aero Street Pro',
    price: '1.890.000đ',
    tag: 'Best seller',
    description: 'Phối đồ đẹp, đế êm, đi cả ngày vẫn nhẹ chân.',
  },
  {
    name: 'Midnight Runner X',
    price: '2.290.000đ',
    tag: 'New drop',
    description: 'Upper thoáng khí, form ôm chân, hợp chạy nhẹ và đi phố.',
  },
  {
    name: 'Cloud Court Luxe',
    price: '1.590.000đ',
    tag: 'Limited color',
    description: 'Thiết kế tối giản, dễ phối cùng quần jean hoặc outfit smart casual.',
  },
]

const highlights = [
  'Miễn phí đổi size trong 30 ngày',
  'Ship toàn quốc từ 2-4 ngày',
  'Chất liệu bền, bảo hành keo đế 6 tháng',
]

function App() {
  return (
    <main className="min-h-screen text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-8 lg:px-10">
        <header className="mb-16 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-300">
              SNEAKPEAK
            </p>
            <p className="mt-2 text-sm text-slate-400">Landing page demo cho shop giầy</p>
          </div>
          <a
            href="#collection"
            className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Xem bộ sưu tập
          </a>
        </header>

        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
              Drop mới cho mùa hè 2026
            </span>
            <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Giầy đẹp, êm chân, lên outfit là nổi bật ngay.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Chúng tôi chọn những mẫu sneaker dành cho người thích vừa có style,
              vừa đi lâu không mỏi. Từ đi học, đi làm đến đi chơi cuối tuần — một
              đôi là cân được hết.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#collection"
                className="rounded-full bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-400"
              >
                Mua ngay
              </a>
              <a
                href="#benefits"
                className="rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/8"
              >
                Vì sao chọn shop
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-orange-400/20 blur-3xl" />
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/50 backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-slate-200 via-white to-orange-100 p-8 text-slate-900">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                      Featured pair
                    </p>
                    <h2 className="mt-3 text-3xl font-black sm:text-4xl">Nova Pulse</h2>
                  </div>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
                    2.490.000đ
                  </span>
                </div>

                <div className="relative mt-10 flex h-72 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(226,232,240,0.7)_40%,_rgba(148,163,184,0.4)_100%)]">
                  <div className="absolute h-40 w-40 rounded-full bg-orange-300/40 blur-3xl" />
                  <div className="absolute left-8 top-8 rounded-full border border-slate-900/10 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                    Cushion+ Foam
                  </div>
                  <div className="relative h-32 w-72 -rotate-12 rounded-[4rem_2rem_4rem_2rem] border border-slate-900/10 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 shadow-[0_30px_60px_rgba(15,23,42,0.3)]">
                    <div className="absolute left-8 top-7 h-7 w-24 rounded-full border border-white/10 bg-slate-800" />
                    <div className="absolute right-10 top-10 h-8 w-20 rounded-full bg-orange-400/80 blur-[2px]" />
                    <div className="absolute bottom-4 left-6 right-6 h-5 rounded-full bg-white/80" />
                    <div className="absolute bottom-6 left-10 h-6 w-32 rounded-full bg-slate-100" />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="rounded-2xl bg-white/70 p-4">
                    <p className="text-2xl font-black">4.9/5</p>
                    <p className="mt-1 text-slate-600">2.1k đánh giá</p>
                  </div>
                  <div className="rounded-2xl bg-white/70 p-4">
                    <p className="text-2xl font-black">24h</p>
                    <p className="mt-1 text-slate-600">Giao nội thành</p>
                  </div>
                  <div className="rounded-2xl bg-white/70 p-4">
                    <p className="text-2xl font-black">30 ngày</p>
                    <p className="mt-1 text-slate-600">Đổi size free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Collection nổi bật
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Những đôi giầy bán chạy nhất tuần này
            </h2>
          </div>
          <p className="max-w-xl text-slate-400">
            Thiết kế landing page tập trung vào chuyển đổi: sản phẩm rõ ràng, CTA nổi,
            social proof dễ thấy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredShoes.map((shoe) => (
            <article
              key={shoe.name}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/7"
            >
              <span className="inline-flex rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-orange-200">
                {shoe.tag}
              </span>
              <div className="mt-5 flex h-44 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
                <div className="h-20 w-44 -rotate-12 rounded-[4rem_1.75rem_4rem_1.75rem] border border-white/10 bg-gradient-to-r from-slate-100 via-white to-orange-200 shadow-lg shadow-black/30" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-white">{shoe.name}</h3>
              <p className="mt-2 text-slate-400">{shoe.description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xl font-black text-cyan-200">{shoe.price}</span>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-orange-200">
                  Thêm vào giỏ
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="benefits" className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">
            Tối ưu cho shop online
          </p>
          <h2 className="mt-4 text-3xl font-black text-white">Một landing page đủ để chốt đơn nhanh hơn</h2>
          <p className="mt-4 leading-8 text-slate-300">
            Bố cục này phù hợp để bạn tiếp tục nối form đặt hàng, Messenger, Zalo,
            hoặc pixel quảng cáo. Nền tảng Vite + React chạy nhẹ, dễ sửa và tiện deploy.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[
            ['Tốc độ nhanh', 'Build nhẹ, phù hợp landing page chạy ads.'],
            ['Dễ mở rộng', 'Có thể thêm giỏ hàng, form, tracking, chatbot.'],
            ['Mobile-first', 'Thiết kế ưu tiên điện thoại, CTA rõ ràng.'],
            ['Brand-ready', 'Dễ thay màu, logo, nội dung và ảnh thật của shop.'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
