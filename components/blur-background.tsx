export function BlurBackground() {
  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-hidden">
      {/* Desktop: blur da direita para esquerda */}
      {/* Mobile: blur de baixo para cima, centralizado */}
      <div className="absolute right-1/3 top-1/2 -translate-y-1/2 translate-x-1/2 md:right-1/3 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 max-md:left-1/2 max-md:bottom-1/4 max-md:-translate-x-1/2 max-md:translate-y-1/2">
        <div
          className="w-[800px] h-[800px] rounded-full blur-[200px] opacity-100 max-md:w-[600px] max-md:h-[600px]"
          style={{ backgroundColor: "#29ff00" }}
        ></div>
      </div>

      <div className="absolute right-1/3 top-1/2 -translate-y-1/2 translate-x-1/2 md:right-1/3 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 max-md:left-1/2 max-md:bottom-1/4 max-md:-translate-x-1/2 max-md:translate-y-1/2">
        <div
          className="w-[600px] h-[600px] rounded-full blur-[150px] opacity-100 max-md:w-[450px] max-md:h-[450px]"
          style={{ backgroundColor: "#4dff33" }}
        ></div>
      </div>

      <div className="absolute right-1/3 top-1/2 -translate-y-1/2 translate-x-1/2 md:right-1/3 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 max-md:left-1/2 max-md:bottom-1/4 max-md:-translate-x-1/2 max-md:translate-y-1/2">
        <div
          className="w-[400px] h-[400px] rounded-full blur-[100px] opacity-95 max-md:w-[300px] max-md:h-[300px]"
          style={{ backgroundColor: "#70ff66" }}
        ></div>
      </div>

      <div className="absolute right-1/3 top-1/2 -translate-y-1/2 translate-x-1/2 md:right-1/3 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 max-md:left-1/2 max-md:bottom-1/4 max-md:-translate-x-1/2 max-md:translate-y-1/2">
        <div className="w-[600px] h-[600px] bg-white rounded-full blur-[100px] opacity-95 max-md:w-[400px] max-md:h-[400px]"></div>
      </div>
    </div>
  )
}
