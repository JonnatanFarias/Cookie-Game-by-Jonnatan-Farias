"use client";

import "./globals.css";
import { useState, useEffect } from "react";

export default function RootLayout() {
  const [valorInicial, setValorInicial] = useState(0);
  const [cursoresAutomaticos, setCursoresAutomaticos] = useState(0);
  const [custoCursor, setCustoCursor] = useState(50);

  const [multiplicadorClique, setMultiplicadorClique] = useState(1);
  const [custoMultiplicador, setCustoMultiplicador] = useState(100);

  // Efeito para gerar cookies automáticos
  useEffect(() => {
    if (cursoresAutomaticos > 0) {
      const intervalo = setInterval(() => {
        setValorInicial((prev) => prev + cursoresAutomaticos);
      }, 1000);
      return () => clearInterval(intervalo);
    }
  }, [cursoresAutomaticos]);

  // Comprar cursor automático
  const comprarCursor = () => {
    if (valorInicial >= custoCursor) {
      setValorInicial(valorInicial - custoCursor);
      setCursoresAutomaticos(cursoresAutomaticos + 1);
      setCustoCursor(Math.floor(custoCursor * 1.2)); // aumenta preço
    }
  };

  // Comprar multiplicador de clique
  const comprarMultiplicador = () => {
    if (valorInicial >= custoMultiplicador) {
      setValorInicial(valorInicial - custoMultiplicador);
      setMultiplicadorClique(multiplicadorClique * 2); // dobra o clique
      setCustoMultiplicador(Math.floor(custoMultiplicador * 2)); // dobra o preço
    }
  };

  return (
    <html lang="pt-BR">
      <body>
        <div className="w-full h-screen flex flex-col items-center bg-red-400">
          <div className="text-center">
            <h1 className="text-white font-bold text-4xl">Cookie Game</h1>
            <small className="text-white">Dev: Jonnatan Farias</small>
          </div>

          {/* Contador de cookies */}
          <div className="w-full text-center">
            <h2 className="m-8 text-6xl font-bold text-white">
              {valorInicial}
            </h2>
          </div>

          {/* Cookie clicável */}
          <div className="h-[300px] flex flex-col justify-center">
            <img
              className="cursor-pointer transition-transform duration-150 active:scale-90 animate-spin-slow"
              width={200}
              src="https://png.pngtree.com/png-vector/20250425/ourmid/pngtree-chocolate-chip-cookie-icon-white-background-png-image_16100260.png"
              alt="Cookie"
              onClick={() =>
                setValorInicial(valorInicial + multiplicadorClique)
              }
            />
            <p className="text-white mt-4">
              +{multiplicadorClique} por clique
            </p>
          </div>

          {/* Loja */}
          <div className="mt-6 bg-amber-200 p-4 rounded shadow-lg w-[300px] text-center">
            <h3 className="font-bold text-lg mb-2">Loja</h3>

            {/* Comprar Cursor */}
            <button
              className={`cursor-pointer w-full px-4 py-2 mb-3 rounded font-semibold ${valorInicial >= custoCursor
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-gray-400 text-gray-700 cursor-not-allowed"
                }`}
              onClick={comprarCursor}
              disabled={valorInicial < custoCursor}
            >
              Comprar Cursor ({custoCursor})
            </button>
            <p className="mb-4">Você tem: {cursoresAutomaticos} cursores</p>

            {/* Comprar Multiplicador */}
            <button
              className={`cursor-pointer w-full px-4 py-2 rounded font-semibold ${valorInicial >= custoMultiplicador
                  ? "bg-blue-500 hover:bg-blue-600 text-white"
                  : "bg-gray-400 text-gray-700 cursor-not-allowed"
                }`}
              onClick={comprarMultiplicador}
              disabled={valorInicial < custoMultiplicador}
            >
              Comprar Multiplicador ({custoMultiplicador})
            </button>
            <p className="mt-2">
              Multiplicador atual: x{multiplicadorClique}
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
