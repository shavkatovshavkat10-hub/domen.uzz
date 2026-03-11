async function checkDomain() {
    const input = document.getElementById('domainInput');
    const btn = document.getElementById('searchBtn');
    const resultBox = document.getElementById('resultBox');
    const domain = input.value.trim();

    if (!domain || !domain.includes('.')) {
        input.classList.add('border-red-500');
        setTimeout(() => input.classList.remove('border-red-500'), 1000);
        return;
    }

    // Yuklash holati
    btn.disabled = true;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="loader"></span>';
    resultBox.classList.add('hidden');

    try {
        // Cloudflare API simulyatsiyasi (1.5 sek kutish)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const isAvailable = Math.random() > 0.4; // Tasodifiy natija
        
        resultBox.classList.remove('hidden');
        resultBox.classList.add('animate-pop');

        if (isAvailable) {
            resultBox.innerHTML = `
                <div class="bg-green-500/10 border border-green-500/30 p-8 rounded-[2.5rem] flex items-center justify-between">
                    <div class="text-left">
                        <h3 class="text-2xl font-bold text-green-400">🎉 Tabriklaymiz!</h3>
                        <p class="text-slate-400"><b>${domain}</b> bo'sh, uni band qilish mumkin.</p>
                    </div>
                    <button class="bg-green-600 hover:bg-green-500 px-8 py-3 rounded-xl font-bold transition">Sotib olish</button>
                </div>
            `;
        } else {
            resultBox.innerHTML = `
                <div class="bg-red-500/10 border border-red-500/30 p-8 rounded-[2.5rem] flex items-center gap-6">
                    <div class="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl">😔</div>
                    <div class="text-left">
                        <h3 class="text-2xl font-bold text-red-400">Afsus, band!</h3>
                        <p class="text-slate-400"><b>${domain}</b> allaqachon ro'yxatdan o'tgan.</p>
                    </div>
                </div>
            `;
        }
    } catch (e) {
        alert("Xatolik yuz berdi!");
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
        lucide.createIcons();
    }
}