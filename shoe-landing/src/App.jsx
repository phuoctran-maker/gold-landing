const featuredProducts = [
  {
    name: 'Nhẫn vàng 24K Kim Phúc',
    price: '12.800.000đ',
    tag: 'Bán chạy',
    description: 'Thiết kế tinh tế, hợp làm quà tặng hoặc tích trữ lâu dài.',
  },
  {
    name: 'Lắc tay vàng 18K Ánh Kim',
    price: '18.500.000đ',
    tag: 'Mới về',
    description: 'Kiểu dáng sang trọng, nổi bật nhưng vẫn dễ đeo hằng ngày.',
  },
  {
    name: 'Dây chuyền vàng 9999 Thịnh Vượng',
    price: '26.900.000đ',
    tag: 'Cao cấp',
    description: 'Chất vàng sáng đẹp, chế tác chắc tay, phù hợp tặng dịp đặc biệt.',
  },
]

const highlights = [
  'Cam kết vàng đúng tuổi, đủ trọng lượng',
  'Hỗ trợ thu đổi nhanh, báo giá minh bạch',
  'Miễn phí làm sạch và đánh bóng định kỳ',
]

const trustPoints = [
  ['Giá cập nhật liên tục', 'Theo sát thị trường để khách dễ chốt đơn và an tâm mua bán.'],
  ['Chứng từ rõ ràng', 'Hoá đơn, kiểm định và thông tin sản phẩm đầy đủ sau mỗi giao dịch.'],
  ['Tư vấn nhanh', 'Đội ngũ hỗ trợ lựa chọn quà tặng, cưới hỏi, tích sản và đầu tư.'],
  ['Giao hàng an toàn', 'Đóng gói kín đáo, bảo mật thông tin, hỗ trợ ship toàn quốc.'],
]

function App() {
  return (
    <main className="min-h-screen text-amber-50">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-8 lg:px-10">
        <header className="mb-16 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
              KIM TÍN PHÁT
            </p>
            <p className="mt-2 text-sm text-amber-100/70">
              Landing page giới thiệu cửa hàng vàng bạc đá quý
            </p>
          </div>
          <a
            href="#products"
            className="rounded-full border border-amber-200/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Xem sản phẩm
          </a>
        </header>

        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-200">
              Vàng chuẩn tuổi • Giá minh bạch • Thu đổi nhanh
            </span>
            <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Chọn vàng đẹp, giữ giá tốt, mua bán an tâm mỗi ngày.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-amber-50/80 sm:text-xl">
              Chúng tôi cung cấp vàng trang sức và vàng tích sản với quy trình minh bạch,
              thiết kế sang trọng và dịch vụ chăm sóc tận tâm. Phù hợp cho cưới hỏi,
              quà tặng hoặc tích lũy tài sản bền vững.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-amber-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:bg-amber-300"
              >
                Nhận tư vấn ngay
              </a>
              <a
                href="#benefits"
                className="rounded-full border border-amber-200/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/8"
              >
                Vì sao chọn chúng tôi
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-amber-50/90 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-amber-300/25 via-yellow-500/10 to-orange-400/20 blur-3xl" />
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/65 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-200 p-8 text-slate-900">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
                      Sản phẩm nổi bật
                    </p>
                    <h2 className="mt-3 text-3xl font-black sm:text-4xl">Miếng vàng 9999</h2>
                  </div>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
                    89.900.000đ/lượng
                  </span>
                </div>

                <div className="relative mt-10 flex h-72 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),_rgba(254,240,138,0.7)_40%,_rgba(217,119,6,0.25)_100%)]">
                  <div className="absolute h-48 w-48 rounded-full bg-amber-300/50 blur-3xl" />
                  <div className="absolute left-8 top-8 rounded-full border border-slate-900/10 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                    9999 Gold
                  </div>
                  <div className="relative flex h-40 w-56 items-center justify-center rounded-[1.75rem] border border-amber-700/15 bg-gradient-to-br from-yellow-200 via-amber-300 to-yellow-500 shadow-[0_30px_60px_rgba(146,64,14,0.28)]">
                    <div className="absolute inset-4 rounded-[1.25rem] border border-white/35" />
                    <div className="text-center">
                      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-900/70">
                        Kim Tín Phát
                      </p>
                      <p className="mt-3 text-4xl font-black text-amber-950">9999</p>
                      <p className="mt-2 text-sm font-semibold text-amber-900/80">Vàng tích sản cao cấp</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="rounded-2xl bg-white/65 p-4">
                    <p className="text-2xl font-black">15+</p>
                    <p className="mt-1 text-slate-600">Năm uy tín</p>
                  </div>
                  <div className="rounded-2xl bg-white/65 p-4">
                    <p className="text-2xl font-black">4.9/5</p>
                    <p className="mt-1 text-slate-600">Đánh giá khách</p>
                  </div>
                  <div className="rounded-2xl bg-white/65 p-4">
                    <p className="text-2xl font-black">24/7</p>
                    <p className="mt-1 text-slate-600">Báo giá nhanh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Danh mục nổi bật
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Những sản phẩm được khách hàng quan tâm nhiều nhất
            </h2>
          </div>
          <p className="max-w-xl text-amber-50/65">
            Landing page được tối ưu để giới thiệu thương hiệu vàng, nhấn mạnh niềm tin,
            giá trị sản phẩm và kêu gọi khách để lại nhu cầu tư vấn.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/7"
            >
              <span className="inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
                {product.tag}
              </span>
              <div className="mt-5 flex h-44 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-amber-900/70 via-yellow-700/60 to-amber-500/50">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-amber-100/30 bg-gradient-to-br from-yellow-100 to-amber-400 text-2xl font-black text-amber-950 shadow-lg shadow-black/20">
                  Au
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-bold text-white">{product.name}</h3>
              <p className="mt-2 text-amber-50/65">{product.description}</p>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-xl font-black text-amber-200">{product.price}</span>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200">
                  Tư vấn sản phẩm
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="benefits"
        className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-10"
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Dành cho cửa hàng vàng
          </p>
          <h2 className="mt-4 text-3xl font-black text-white">
            Một landing page đẹp để tăng niềm tin và chốt khách nhanh hơn
          </h2>
          <p className="mt-4 leading-8 text-amber-50/75">
            Bạn có thể dùng giao diện này để chạy quảng cáo, giới thiệu thương hiệu,
            cập nhật giá vàng, hoặc nối thêm form đặt lịch tư vấn, Zalo, Messenger,
            hotline và công cụ tracking chuyển đổi.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {trustPoints.map(([title, desc]) => (
            <div key={title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-amber-50/65">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-6 pb-16 pt-6 lg:px-10">
        <div className="rounded-[2rem] border border-amber-300/15 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-orange-400/15 p-8 backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
                Liên hệ nhanh
              </p>
              <h2 className="mt-3 text-3xl font-black text-white">
                Cần báo giá vàng hoặc tư vấn mẫu phù hợp?
              </h2>
              <p className="mt-3 max-w-2xl text-amber-50/75">
                Để lại hotline, Zalo hoặc gắn nút chat trực tiếp để khách liên hệ ngay
                khi họ vừa xem landing page.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:0900000000"
                className="rounded-full bg-amber-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Gọi ngay
              </a>
              <a
                href="https://zalo.me"
                className="rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/8"
              >
                Chat Zalo
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
