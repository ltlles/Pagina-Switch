/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Gamepad2, RefreshCw, PackagePlus, Languages, Download, MonitorPlay, Key, Cpu, Info } from 'lucide-react';

const games = [
  {
    id: 'echoes-of-wisdom',
    title: 'The Legend of Zelda: Echoes of Wisdom',
    image: 'https://imgs.search.brave.com/hfT7mv09eInP3Jco_aL5lsbjMXCI1QsebBzLQhFXvIk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubmludGVuZG8u/Y29tL2ltYWdlL3Vw/bG9hZC9hcl8xNjo5/LGNfbHBhZCx3XzEy/NDAvYl93aGl0ZS9m/X2F1dG8vcV9hdXRv/L3N0b3JlL3NvZnR3/YXJlL3N3aXRjaC83/MDAxMDAwMDA4NDYx/OC9lM2E0OWNmMTQx/ODBjZWMwOWM1MTU1/OTVmYjcxMjFiMDQ4/YTBmODMyN2VhZTJk/MjQ4OTA5ZDBmMGM2/NGE5ZGM5',
    links: [
      { label: 'Download (Base Game)', url: 'https://datanodes.to/w5zxvuccs9sm/The_Legend_of_Zelda_Echoes_of_Wisdom_Switch_NSP_Base_Game.rar', type: 'base' },
      { label: 'Update 1.0.2', url: 'https://datanodes.to/fe4aeh0d4jyj/The_Legend_of_Zelda_Echoes_of_Wisdom_Switch_NSP_UPDATE_1.0.2.rar', type: 'update' }
    ]
  },
  {
    id: 'breath-of-the-wild',
    title: 'The Legend of Zelda: Breath of the Wild',
    image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_656/b_white/f_auto/q_auto/store/software/switch/70010000000025/7137262b5a64d921e193653f8aa0b722925abc5680380ca0e18a5cfd91697f58',
    links: [
      { label: 'Download (Base Game)', url: 'https://datanodes.to/guc49nzhc0d6/The-Legend-of-Zelda-Breath-of-the-Wild-NSP-ROMSLAB.rar', type: 'base' },
      { label: 'Update 1.6.0', url: 'https://datanodes.to/ow692o91169e/The-Legend-of-Zelda-Breath-of-theWild-nsp-Update_1.6.0.rar', type: 'update' },
      { label: 'DLCs (Pack 1 & 2)', url: 'https://datanodes.to/d1pbzamzttbk/The-Legend-of-Zelda-Breath-of-the-Wild-nsp-romslab-_DLC_Pack_1_2_.rar', type: 'dlc' },
      { label: 'Tradução (Texto)', url: 'https://download2293.mediafire.com/3vynucxjnsdg5Gc73SkmCtAREQNzPq-j-gziE6rTgxDTkqsVuh4DfO-ZmHvV_zo4icr90e05LT5R_tFJO9v6XESc5eVNyo4WnDhV-vByghtC83O23LyRM19Bgwk6EFo5CdgmA_On-nepcMr9ffpQKl_Dz9AZjr5YySEEHQD5ho2U/bexswq33aniwnmq/Legendas+BOTW+%28ver.+Switch%29.zip', type: 'translation' },
      { label: 'Dublagem (PT-BR)', url: 'https://download2297.mediafire.com/lb38h9on47ggHNqntt01NfEcEvgq81KUo23swJbt3yNyWc1wzrdBwBv5lD_IwZlH6qydI6b1NE2Sx8AZ6m8xxiBXlzyxCQnJOrQEVJFqraY_1x2OqjEfScPbB3jl3l2UzsZNvL8hqst-DaqgfZVapHqNZXNRN5Gl8WnhFowMGhHm/jo4hxg3quwzcgbv/Dublagem+BOTW+%28ver.+Switch+-+Yuzu+-+Ryujinx%29.zip', type: 'translation' }
    ]
  },
  {
    id: 'links-awakening',
    title: 'The Legend of Zelda: Link’s Awakening',
    image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_656/b_white/f_auto/q_auto/store/software/switch/70010000020033/df825d5fc6747b66b051f5d3ba6a412fe625ea7878b6a10c93bb8312195682b1',
    links: [
      { label: 'Download (Base Game)', url: 'https://datanodes.to/vyr9s2t61z21/The-Legend-of-Zelda-Links-Awakening-NSP-Base-Game.rar', type: 'base' },
      { label: 'Update 1.0.1', url: 'https://datanodes.to/az3d8vjzky4f/The-Legend-of-Zelda-Links-Awakening-NSP-Update-1-0-1.rar', type: 'update' },
      { label: 'Tradução (Texto)', url: 'https://download848.mediafire.com/z4wti75gt8pg3yUSJo8En2nDnLJG82n8FBfHg6wCWxGdTSBzv8MQ1D5U-p2gXppWaB0SEdu8jyCctn8GAY4stCGIWZEqY_pTGZE8kdFu0a5Vfk3eFAMEwUUTgTtw9D30vd9HbvVi9oiWzxVaY3o2eDZhYLhJj-pNIpK82PpJ5byo/0y0xj2vul7lvcqc/TriforceHeroes-ZAWK.rar', type: 'translation' }
    ]
  },
  {
    id: 'skyward-sword',
    title: 'The Legend of Zelda: Skyward Sword HD',
    image: 'https://nswpedia.com/wp-content/uploads/2024/03/The-Legend-of-Zelda-Skyward-Sword-HD.jpg.webp',
    links: [
      { label: 'Download (Base Game)', url: 'https://datanodes.to/7kswrmfsv3hp/The-Legend-of-Zelda-Skyward-Sword-HD-Base-Game.rar', type: 'base' },
      { label: 'Update 1.0.1', url: 'https://datanodes.to/j41uvczgdrj4/The-Legend-of-Zelda-Skyward-Sword-HD-Update_1.0.1.rar', type: 'update' },
      { label: 'Tradução (Texto)', url: 'https://download1078.mediafire.com/f1610y9e9hegrFtgCvCggFhmRVJpYoktA9tzgCh2H5Om16cgl350QKOGe0DHWTqyWpL4BZc_iwgdL_Pgxx-zi2jchiw1ppHXP-MX67zoLdsvlMEokEg27WqAQsYauqFgS7dmSMzGlIGb5ssgYOAy7XPU4GoI8KHx3fy-SZJQ_cGW/7msp3amxlcly6mr/Tradu%C3%A7%C3%A3o_PT_BR_Skyward_Sword.rar', type: 'translation' }
    ]
  }
];

const getIcon = (type: string) => {
  switch (type) {
    case 'base': return <Gamepad2 className="w-5 h-5" />;
    case 'update': return <RefreshCw className="w-5 h-5" />;
    case 'dlc': return <PackagePlus className="w-5 h-5" />;
    case 'translation': return <Languages className="w-5 h-5" />;
    default: return <Download className="w-5 h-5" />;
  }
};

const getColor = (type: string) => {
  switch (type) {
    case 'base': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20';
    case 'update': return 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20';
    case 'dlc': return 'bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20';
    case 'translation': return 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20';
    default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20 hover:bg-gray-500/20';
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/5 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Gamepad2 className="w-6 h-6 text-zinc-950" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Jogos do Tellinho</h1>
            <p className="text-sm text-zinc-400 font-medium">Acervo de ROMs e Traduções</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Emulator Setup Section */}
        <div className="mb-12 bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-zinc-800/50 flex items-center gap-3">
            <MonitorPlay className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Como Jogar no PC (Emulador Ryujinx)</h2>
          </div>
          
          <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Downloads */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2">
                <Download className="w-5 h-5 text-zinc-400" /> Arquivos Necessários
              </h3>
              <div className="flex flex-col gap-3">
                <a href="https://ryujinx.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 transition-colors">
                  <MonitorPlay className="w-5 h-5 text-blue-400" />
                  <div className="flex-1">
                    <div className="font-medium text-white">Emulador Ryujinx</div>
                    <div className="text-sm text-zinc-400">Baixe a versão mais recente</div>
                  </div>
                  <Download className="w-4 h-4 text-zinc-500" />
                </a>
                <a href="https://prodkeys.io/wp-content/uploads/2026/02/ProdKeys.io-21.2.0.zip" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 transition-colors">
                  <Key className="w-5 h-5 text-amber-400" />
                  <div className="flex-1">
                    <div className="font-medium text-white">PROD KEYS (21.2.0)</div>
                    <div className="text-sm text-zinc-400">Chaves de descriptografia</div>
                  </div>
                  <Download className="w-4 h-4 text-zinc-500" />
                </a>
                <a href="https://github.com/THZoria/NX_Firmware/releases/download/21.2.0/Firmware.21.2.0.zip" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 transition-colors">
                  <Cpu className="w-5 h-5 text-purple-400" />
                  <div className="flex-1">
                    <div className="font-medium text-white">FIRMWARE (21.2.0)</div>
                    <div className="text-sm text-zinc-400">Sistema do console</div>
                  </div>
                  <Download className="w-4 h-4 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* Tutorial */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2">
                <Info className="w-5 h-5 text-zinc-400" /> Passo a Passo de Instalação
              </h3>
              <ol className="relative border-l border-zinc-700 ml-3 space-y-6">
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">1</span>
                  <h4 className="font-medium text-white mb-1">Instale o Ryujinx</h4>
                  <p className="text-sm text-zinc-400">Baixe e extraia o emulador em uma pasta de sua preferência. Abra o arquivo executável do Ryujinx.</p>
                </li>
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">2</span>
                  <h4 className="font-medium text-white mb-1">Adicione as Prod Keys</h4>
                  <p className="text-sm text-zinc-400">No Ryujinx, vá em <strong>File &gt; Open Ryujinx Folder</strong>. Abra a pasta <strong>system</strong> e cole os arquivos extraídos do ZIP das Prod Keys lá dentro.</p>
                </li>
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">3</span>
                  <h4 className="font-medium text-white mb-1">Instale o Firmware</h4>
                  <p className="text-sm text-zinc-400">No emulador, vá em <strong>Tools &gt; Install Firmware &gt; Install a firmware from XCI or ZIP</strong>. Selecione o arquivo ZIP do Firmware que você baixou e confirme.</p>
                </li>
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">4</span>
                  <h4 className="font-medium text-white mb-1">Adicione os Jogos</h4>
                  <p className="text-sm text-zinc-400">Vá em <strong>Options &gt; Settings &gt; General</strong>, clique em <strong>Add</strong> em "Game Directories" e selecione a pasta onde você salvou as ROMs baixadas abaixo.</p>
                </li>
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">5</span>
                  <h4 className="font-medium text-white mb-1">Instale Updates e DLCs</h4>
                  <p className="text-sm text-zinc-400">Clique com o botão direito no jogo na lista do emulador. Para updates, escolha <strong>Manage Title Updates</strong>. Para DLCs, escolha <strong>Manage DLC</strong>. Clique em <strong>Add</strong> e selecione os arquivos baixados.</p>
                </li>
                <li className="pl-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-950 text-xs font-bold text-emerald-400">6</span>
                  <h4 className="font-medium text-white mb-1">Adicione Traduções e Mods</h4>
                  <p className="text-sm text-zinc-400">Clique com o botão direito no jogo e escolha <strong>Open Mods Directory</strong>. Extraia a pasta da tradução ou mod (que geralmente contém uma pasta chamada <code>romfs</code> ou <code>exefs</code>) dentro deste diretório que abriu.</p>
                </li>
              </ol>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {games.map((game) => (
            <div 
              key={game.id} 
              className="group bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors duration-300"
            >
              {/* Card Header Image */}
              <div className="h-48 relative overflow-hidden bg-zinc-800">
                <img 
                  src={game.image} 
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
                <h2 className="absolute bottom-4 left-6 right-6 text-xl font-bold text-white leading-tight">
                  {game.title}
                </h2>
              </div>

              {/* Links List */}
              <div className="p-6 flex flex-col gap-3">
                {game.links.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${getColor(link.type)}`}
                  >
                    <div className="shrink-0">
                      {getIcon(link.type)}
                    </div>
                    <span className="font-medium flex-1">{link.label}</span>
                    <Download className="w-4 h-4 opacity-50 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 mt-12 text-center text-zinc-500 text-sm">
        <p>Este site é apenas um agregador de links. Não hospedamos nenhum arquivo.</p>
      </footer>
    </div>
  );
}
