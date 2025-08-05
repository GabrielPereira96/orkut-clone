import {
  HomeIcon,
  MessageSquareText,
  UsersIcon,
  GroupIcon,
} from 'lucide-react';

export default function HomePage() {
  const posts = [
    {
      id: 1,
      autor: 'Ana Clara',
      avatar: 'https://i.pravatar.cc/150?img=32',
      texto: 'Amo essa comunidade! 💖',
      data: '05/08/2025',
    },
    {
      id: 2,
      autor: 'Carlos Henrique',
      avatar: 'https://i.pravatar.cc/150?img=15',
      texto: 'Quem lembra do Buddy Poke? 😍',
      data: '04/08/2025',
    },
    {
      id: 3,
      autor: 'Marina Souza',
      avatar: 'https://i.pravatar.cc/150?img=8',
      texto: 'Hoje é meu aniversário! 🎉',
      data: '03/08/2025',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-blue-100 flex flex-col">
      
      {/* Header responsivo */}
      <header className="bg-blue-200 shadow-md px-6 py-4 flex flex-col sm:flex-row flex-wrap sm:items-center sm:justify-between gap-4">
        {/* Logo + Menu */}
        <div className="flex items-center gap-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-pink-600 whitespace-nowrap">
            orkut<span className="text-purple-600">.</span>
          </h1>
          <nav className="hidden sm:flex gap-4 text-pink-700 font-medium">
            <a href="/home" className="hover:underline">Início</a>
            <a href="#" className="hover:underline">Recados</a>
            <a href="#" className="hover:underline">Amigos</a>
            <a href="#" className="hover:underline">Comunidades</a>
          </nav>
        </div>

        {/* Barra de busca */}
        <div className="flex-1 max-w-md w-full">
          <input
            type="text"
            placeholder="Pesquisar no Orkut..."
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Botão sair */}
        <a
          href="/login"
          className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-600 transition-colors whitespace-nowrap text-center"
        >
          Sair
        </a>
      </header>

      {/* Conteúdo principal com grid responsivo */}
      <div className="flex-1 px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-6">
          
          {/* Sidebar esquerda (visível em telas grandes) */}
          <aside className="hidden lg:block w-64 bg-white shadow-md p-6">
            <div className="mb-8">
              <h2 className="text-xl font-bold text-pink-500">Meu Perfil</h2>
              <img
                src="https://via.placeholder.com/150"
                alt="Foto de perfil"
                className="w-24 h-24 rounded-full mt-4"
              />
              <p className="mt-2 text-gray-700">Fulano da silva</p>
            </div>

            <nav className="flex flex-col gap-3 mt-6 text-pink-600 font-medium">
              <a href="#" className="flex items-center gap-2 hover:underline">
                <HomeIcon size={18} />
                Início
              </a>
              <a href="#" className="flex items-center gap-2 hover:underline">
                <MessageSquareText size={18} />
                Recados
              </a>
              <a href="#" className="flex items-center gap-2 hover:underline">
                <UsersIcon size={18} />
                Amigos
              </a>
              <a href="#" className="flex items-center gap-2 hover:underline">
                <GroupIcon size={18} />
                Comunidades
              </a>
            </nav>
          </aside>

          {/* Feed principal */}
          <main className="w-full">
            <h2 className="text-2xl font-semibold text-pink-600 mb-4">Seu Feed</h2>

            {/* Posts simulados */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-white p-4 rounded-lg shadow-md flex gap-4">
                  <img
                    src={post.avatar}
                    alt={`Avatar de ${post.autor}`}
                    className="w-14 h-14 rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-pink-600">{post.autor}</h3>
                    <p className="text-gray-700">{post.texto}</p>
                    <span className="text-xs text-gray-400">{post.data}</span>
                  </div>
                </div>
              ))}
            </div>
          </main>

          {/* Sidebar direita (amigos e comunidades) */}
          <aside className="hidden xl:block w-64 space-y-4">
            {/* Amigos */}
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-pink-600 mb-2">Amigos (8)</h3>
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/150?img=${i + 10}`}
                    alt="Amigo"
                    className="w-14 h-14 rounded-full object-cover"
                  />
                ))}
              </div>
            </div>

            {/* Comunidades */}
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-pink-600 mb-2">Comunidades (4)</h3>
              <ul className="text-sm text-gray-700 list-disc list-inside">
                <li>Eu Amo HTML</li>
                <li>CSS é Vida</li>
                <li>Amigos do Orkut</li>
                <li>React Brasil</li>
              </ul>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
