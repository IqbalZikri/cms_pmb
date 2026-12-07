export default function AppLogoIconLogin() {
    return (
        <div className="mb-5 flex items-center gap-3 border-b-1 p-[30px]">
            <img
                src={'/logo_uca.jpg'}
                alt="Logo Universitas Cendekia Abditama"
                className="w-[80px]"
            />
            <div className="min-w-0 border-l border-border pl-3">
                <strong className="block text-xl leading-none font-light text-[#0f7134] text-shadow-lg/10 md:text-2xl">
                    Penerimaan
                    <br />
                    Mahasiswa Baru
                </strong>
            </div>
        </div>
    );
}
