export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 to-blue-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden">
        
        {/* Lado esquerdo: frase nostálgica */}
        <div className="md:w-1/2 p-10 bg-pink-100 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-pink-600 mb-4">
            orkut<span className="text-purple-600"></span>
          </h1>
          <p className="text-gray-700 text-lg">
            <strong>Conecte-se</strong> aos seus amigos e familiares. <br />
            <strong>Compartilhe</strong> seus momentos. <br />
            <strong>Reviva</strong> a nostalgia.
          </p>
          <p className="text-sm text-gray-500 mt-6">
            “O Orkut é você mais perto de quem importa.”
          </p>
        </div>

        {/* Lado direito: formulário */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-pink-600 mb-6">Acesse sua conta</h2>
          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="E-mail"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <input
              type="password"
              placeholder="Senha"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <a
              href="/home"
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg text-center transition-colors"
            >
              Entrar
            </a>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            Não tem conta? <a href="/cadastro" className="text-pink-600 hover:underline">Cadastre-se</a>
          </p>
        </div>

      </div>
    </div>
  );
}
