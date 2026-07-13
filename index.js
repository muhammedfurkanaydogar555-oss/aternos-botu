const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder');

const bot = mineflayer.createBot({
  host: 'hayattaklamasunucusu.aternos.me',
  port: 53971,
  username: 'Bot',
  version: false
});

bot.loadPlugin(pathfinder);

bot.on('spawn', () => {
  bot.chat('Merhaba! Beni /msg EgitimBotu [uç/gel/dur] ile yönetebilirsin.');
});

bot.on('whisper', (username, message) => {
  if (username === bot.username) return;

  if (message === 'uç') {
    // Botun uçması için creative moda geçmesi ve havada kalması lazım
    bot.chat('/gamemode creative EgitimBotu');
    bot.chat('Uçuş modu aktif, havaya kalkıyorum!');
    bot.setControlState('jump', true); // Zıplamaya başla
  } 
  else if (message === 'gel') {
    const player = bot.players[username];
    if (player && player.entity) {
      const movements = new Movements(bot);
      bot.pathfinder.setMovements(movements);
      bot.pathfinder.setGoal(new goals.GoalFollow(player.entity, 1), true);
      bot.chat('Geliyorum!');
    }
  } 
  else if (message === 'dur') {
    bot.pathfinder.setGoal(null);
    bot.setControlState('jump', false); // Zıplamayı bırak
    bot.chat('Duraklatıldı.');
  }
});