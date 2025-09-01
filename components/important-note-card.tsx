export function ImportantNoteCard() {
  const clipPath = "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)"

  return (
    <div
      className="relative p-8 h-full backdrop-blur-sm"
      style={{
        clipPath,
        boxShadow: "0 0 20px rgba(51, 225, 67, 0.3)",
      }}
    >
      <div
        className="absolute inset-0 p-[2px]"
        style={{
          background: "linear-gradient(45deg, #33e143, white, #33e143, white, #33e143)",
          clipPath,
        }}
      >
        <div
          className="w-full h-full bg-black relative overflow-hidden"
          style={{
            clipPath,
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#33e143]/10 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full">
        <h3 className="text-2xl font-bold mb-4 font-sans" style={{ color: "#33e143" }}>
          Importante:
        </h3>

        <p className="text-2xl font-normal mb-4 font-sans" style={{ color: "#33e143" }}>
          Este não é um <br />
          curso teórico.
        </p>

        <p className="text-gray-300 leading-relaxed font-sans">
          É um método validado, usado por players que já faturam alto no mercado global — adaptado para você aplicar
          imediatamente e gerar resultados reais.
        </p>
      </div>
    </div>
  )
}
