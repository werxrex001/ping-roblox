// 1. Достаём ID игры из адреса страницы (например, из /games/920587237/...)
const match = location.pathname.match(/\/games\/(\d+)/);
const placeId = match ? match[1] : null;

async function showPing() {
  if (!placeId) return;

  try {
    // 2. Запрашиваем публичные серверы. В ответе уже есть поле ping.
    const res = await fetch(
      `https://games.roblox.com/v1/games/${placeId}/servers/Public?limit=50`,
      { credentials: "include" } // Важно для авторизации
    );
    const data = await res.json();
    const servers = data.data || [];

    // 3. Создаём панель для вывода
    const panel = document.createElement("div");
    panel.id = "ping-panel";

    if (servers.length === 0) {
      panel.innerHTML = "<h3>Нет доступных серверов</h3>";
    } else {
      // Сортируем: серверы с самым низким пингом будут сверху
      servers.sort((a, b) => (a.ping || 999) - (b.ping || 999));

      panel.innerHTML = "<h3>Пинг серверов</h3>" +
        servers.map(s => `
          <div class="server-row">
            <span>${s.ping != null ? s.ping + ' ms' : '?'}</span>
            <span>${s.playing}/${s.maxPlayers} игроков</span>
          </div>
        `).join("");
    }

    document.body.appendChild(panel);
  } catch (e) {
    console.error("Ошибка при получении пинга:", e);
  }
}

showPing();
