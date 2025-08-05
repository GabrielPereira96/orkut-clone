export default function CadastroPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-pink-300">
        <div className="bg-white p-8 rounded-2x1 shadow-lg w-full max-w-md">
        <h1 className="text-3x1 font-bold text-center text-blue-600 mb-6">Criar conta no Orkut</h1>

        <form className="flex flex-col gap-4">
            <input
            type="text"
            placeholder="Nome Completo"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
            <input
            type="email"
            placeholder="E-mail"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
            <input
            type="password"
            placeholder="Senha"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
            <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors">Criar Conta</button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4">Já tem conta? <a href="/login" className="text-blue-600 hover:underline">Entrar</a></p>
        </div>
    </div>
    );
}