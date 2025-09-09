import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] p-[30px] font-sans flex justify-center">
      <main className="w-full max-w-[1440px] grid grid-cols-12 grid-rows-6 gap-[24px]">

        
        <section className="col-start-1 col-span-8 row-start-1 row-span-2 bg-white rounded-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] p-[24px] flex flex-row gap-[20px]">
          <figure className="w-[280px] h-[176px] flex-shrink-0">
            <Image
              src="/lamp.png"
              alt="Lamp"
              width={280}
              height={176}
              className="w-[280px] h-[176px] object-cover rounded-[12px]"
            />
          </figure>

          <article className="flex-1 flex flex-col justify-between">
            <header>
              <h1 className="text-[22px] font-bold leading-[1.3] text-[#111827]">
                Green plants are going to Extinct about 500 times faster than they should, Study finds
              </h1>
              <p className="mt-[12px] text-[14px] text-[#6B7280] leading-[1.5]">
                If you are the sort of person who just can not keep a plant alive, you are not alone according to a new study published June 10 in the journal Nature..
              </p>
            </header>

            <footer className="flex items-center justify-between mt-[16px]">
              <figure className="flex items-center">
                <Image
                  src="/author.png"
                  alt="David Ramírez"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <figcaption className="ml-[12px]">
                  <p className="text-[14px] font-medium text-[#111827]">David Ramírez</p>
                  <p className="text-[12px] text-[#9CA3AF]">Jun 20, 2019</p>
                </figcaption>
              </figure>

              <button aria-label="share" className="p-[6px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M15 8a3 3 0 10-2.83-4H9.5a1 1 0 00-.71.29L4.3 9.97A2 2 0 004 11.2v6.3A2.5 2.5 0 006.5 20h9A2.5 2.5 0 0018 17.5v-6.5"
                    stroke="#9CA3AF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </footer>
          </article>
        </section>

        
        <aside className="col-start-9 col-span-2 row-start-1 row-span-2 bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] p-[16px]">
          <nav>
            <ul className="flex flex-col gap-[16px]">
              <li className="flex items-center gap-[12px]">
                <span className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] bg-[#F9FAFB] border border-[#E5E7EB]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#9CA3AF" strokeWidth="1.6"/></svg>
                </span>
                <span className="text-[14px] text-[#374151]">Global</span>
              </li>
              <li className="flex items-center gap-[12px]">
                <span className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] bg-[#F9FAFB] border border-[#E5E7EB]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="2" stroke="#9CA3AF" strokeWidth="1.6"/></svg>
                </span>
                <span className="text-[14px] text-[#374151]">Business</span>
              </li>
              <li className="flex items-center gap-[12px]">
                <span className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] bg-[#F9FAFB] border border-[#E5E7EB]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 7l8-4 8 4v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7z" stroke="#9CA3AF" strokeWidth="1.6"/></svg>
                </span>
                <span className="text-[14px] text-[#374151]">Entertainment</span>
              </li>
              <li className="flex items-center gap-[12px]">
                <span className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] bg-[#2563EB]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 7h10v6a4 4 0 01-4 4H11a4 4 0 01-4-4V7z" stroke="#fff" strokeWidth="1.4"/></svg>
                </span>
                <span className="text-[14px] font-semibold text-[#111827]">Sports</span>
              </li>
              <li className="flex items-center gap-[12px]">
                <span className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] bg-[#F9FAFB] border border-[#E5E7EB]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7-4.35-9-8.24C1.2 9.5 3.3 6 6.6 6c2.1 0 3.4 1.2 4.4 2.6C12.9 7.2 14.2 6 16.3 6 19.6 6 21.8 9.5 21 12.76 19 16.65 12 21 12 21z" stroke="#9CA3AF" strokeWidth="1.6"/></svg>
                </span>
                <span className="text-[14px] text-[#374151]">Health</span>
              </li>
            </ul>
          </nav>
        </aside>

        
        <section className="col-start-1 col-span-3 row-start-3 row-span-3 bg-white rounded-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] overflow-hidden">
          <figure className="p-[16px]">
            <Image
              src="/coffee.png"
              alt="Coffee"
              width={320}
              height={224}
              className="w-full h-[224px] object-cover rounded-[12px]"
            />
          </figure>
          <article className="px-[16px] pb-[16px]">
            <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.4]">
              How to make the perfect morning coffee, according to the Science
            </h3>
            <footer className="flex items-center gap-[12px] mt-[16px]">
              <Image src="/tara.png" alt="Tara Gibson" width={36} height={36} className="rounded-full" />
              <figcaption>
                <p className="text-[14px] font-medium text-[#111827]">Tara Gibson</p>
                <p className="text-[12px] text-[#9CA3AF]">Jul 13, 2019</p>
              </figcaption>
            </footer>
          </article>
        </section>

        
        <section className="col-start-5 col-span-4 row-start-3 row-span-1 bg-white rounded-[14px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] p-[16px]">
          <form className="flex items-center gap-[12px]">
            <div className="flex items-center bg-[#F1F5F9] rounded-[10px] px-[12px] py-[10px] flex-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#9CA3AF]">
                <circle cx="11" cy="11" r="7" stroke="#9CA3AF" strokeWidth="1.6"/>
                <path d="M21 21l-4.35-4.35" stroke="#9CA3AF" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
              <input
                aria-label="Search"
                placeholder="Search for articles"
                className="ml-3 bg-transparent outline-none text-[14px] text-[#374151] placeholder-[#9CA3AF] w-full"
              />
            </div>

            <button type="submit" className="w-[44px] h-[44px] flex items-center justify-center bg-[#2563EB] rounded-[8px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="#fff" strokeWidth="1.8"/>
                <path d="M21 21l-4.35-4.35" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </form>

          <nav className="mt-[12px]">
            <ul className="flex gap-[16px] text-[13px] text-[#6B7280] flex-wrap">
              <li className="bg-[#F1F5F9] px-[10px] py-[6px] rounded-md">#Politics</li>
              <li className="bg-[#F1F5F9] px-[10px] py-[6px] rounded-md">#Science</li>
              <li className="bg-[#F1F5F9] px-[10px] py-[6px] rounded-md">#Movies</li>
              <li className="bg-[#F1F5F9] px-[10px] py-[6px] rounded-md">#Technology</li>
            </ul>
          </nav>
        </section>

        
        <article className="col-start-9 col-span-2 row-start-3 row-span-1 bg-white rounded-[14px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] p-[12px] flex gap-[12px] items-center">
          <figure className="w-[80px] h-[60px]">
            <Image src="/building.png" alt="Building" width={80} height={60} className="rounded-[8px] object-cover w-full h-full" />
          </figure>
          <div>
            <h4 className="text-[14px] font-semibold text-[#111827]">An Inspiring Short Film</h4>
            <p className="text-[12px] text-[#9CA3AF] flex items-center gap-[6px] mt-[6px]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M14.752 11.168l-5.197-3.026A1 1 0 008 9.026v5.948a1 1 0 001.555.832l5.197-3.026a1 1 0 000-1.664z"
                  stroke="#9CA3AF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              80,989
            </p>
          </div>
        </article>

        
        <section className="col-start-4 col-span-5 row-start-4 row-span-2 bg-white rounded-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] p-[20px] flex flex-row items-center gap-[20px]">
          <figure className="w-[144px] h-[144px]">
            <Image src="/man.png" alt="Profile" width={144} height={144} className="rounded-[12px] object-cover w-full h-full" />
          </figure>

          <article className="flex-1">
            <header>
              <h3 className="text-[20px] font-bold text-[#111827]">Alex Morrison</h3>
              <p className="text-[14px] text-[#6B7280]">Senior Journalist</p>
            </header>

            <section className="flex gap-[16px] mt-[12px]">
              
              <div className="flex flex-col items-start">
                <div className="bg-[#F1F5F9] px-[14px] py-[10px] rounded-[10px]">
                  <p className="text-[20px] font-bold text-[#111827]">34</p>
                </div>
                <p className="text-[12px] text-[#9CA3AF] mt-[8px]">Articles</p>
              </div>

              
              <div className="flex flex-col items-start">
                <div className="bg-[#F1F5F9] px-[14px] py-[10px] rounded-[10px]">
                  <p className="text-[20px] font-bold text-[#111827]">980</p>
                </div>
                <p className="text-[12px] text-[#9CA3AF] mt-[8px]">Followers</p>
              </div>

              
              <div className="flex flex-col items-start">
                <div className="bg-[#F1F5F9] px-[14px] py-[10px] rounded-[10px]">
                  <p className="text-[20px] font-bold text-[#111827]">8.9</p>
                </div>
                <p className="text-[12px] text-[#9CA3AF] mt-[8px]">Rating</p>
              </div>
            </section>

            <footer className="flex gap-[12px] mt-[16px]">
              <button className="px-[16px] py-[8px] rounded-[8px] border border-[#E5E7EB] text-[14px] text-[#374151]">Chat</button>
              <button className="px-[16px] py-[8px] rounded-[8px] bg-[#2563EB] text-[14px] text-white">Follow</button>
            </footer>
          </article>
        </section>

        
        <nav className="col-start-9 col-span-2 row-start-4 row-span-1 flex items-center justify-center gap-[12px]">
          <button className="w-[44px] h-[44px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="w-[44px] h-[44px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </nav>

        
        <footer className="col-start-9 col-span-2 row-start-4 row-span-2 flex items-center justify-center">
          <section className="w-full bg-white rounded-[12px] border border-[#E5E7EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] p-[12px] flex gap-[8px] flex-wrap justify-center">
            <span className="bg-[#F1F5F9] px-[12px] py-[6px] rounded-[8px] text-[13px] text-[#374151]">Donald Trump</span>
            <span className="bg-[#F1F5F9] px-[12px] py-[6px] rounded-[8px] text-[13px] text-[#374151]">USA</span>
            <span className="bg-[#F1F5F9] px-[12px] py-[6px] rounded-[8px] text-[13px] text-[#374151]">Politics</span>
            <span className="px-[12px] py-[6px] rounded-[8px] text-[13px] text-[#2563EB] border border-[#2563EB] underline decoration-2 decoration-[#2563EB]">2020</span>
          </section>
        </footer>

      </main>
    </div>
  );
}
