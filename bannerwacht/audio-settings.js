(() => {
  const row = document.querySelector('#soundSetting').closest('.setting');
  row.insertAdjacentHTML(
    'afterend',
    '<div class="setting"><label for="musicSetting">Musik</label><input type="checkbox" id="musicSetting"></div><div class="setting volume-setting"><label for="musicVolume">Musiklautstärke <output id="musicVolumeValue" for="musicVolume"></output></label><input type="range" id="musicVolume" min="0" max="100" step="5"></div><div class="setting volume-setting"><label for="effectsVolume">Effektlautstärke <output id="effectsVolumeValue" for="effectsVolume"></output></label><input type="range" id="effectsVolume" min="0" max="100" step="5"></div><div class="audio-preview"><button class="btn secondary" id="previewMusic">Musik anhören</button><button class="btn secondary" id="previewEffects">Effekte anhören</button></div><p class="audio-help">Die Hintergrundmusik läuft auch in den Einstellungen weiter. Jedes Volk hat eigene Lager- und Kampfmusik; die Lautstärken sind aufeinander abgestimmt.</p>'
  );
  const music = document.getElementById('musicSetting');
  music.checked = settings.music !== false;
  music.onchange = () => {
    settings.music = music.checked;
    applySettings();
    window.GameAudio.unlock();
  };
  for (const id of ['musicVolume', 'effectsVolume']) {
    const input = document.getElementById(id),
      output = document.getElementById(id + 'Value');
    input.value = Math.round((settings[id] ?? (id === 'musicVolume' ? 0.35 : 0.65)) * 100);
    const label = () => {
      output.textContent = input.value + ' %';
      input.setAttribute('aria-valuetext', input.value + ' Prozent');
    };
    label();
    input.oninput = () => {
      settings[id] = Number(input.value) / 100;
      label();
      applySettings();
      window.GameAudio.refresh();
    };
  }
  document.getElementById('previewMusic').onclick = () => window.GameAudio.previewMusic();
  document.getElementById('previewEffects').onclick = () => window.GameAudio.previewEffects();
})();

(() => {
  const menu = document.getElementById('menu');
  const p = document.createElement('p');
  p.id = 'musicNotice';
  p.textContent = 'Musik: Kevin MacLeod · CC BY 4.0';
  p.style.fontSize = '12px';
  const credits = document.createElement('details');
  credits.style.cssText = 'font-size:13px;line-height:1.5;overflow-wrap:anywhere';
  credits.innerHTML =
    '<summary>Musikquellen und Lizenzen</summary><p>Alle folgenden Aufnahmen: Kevin MacLeod (incompetech.com), lizenziert unter <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution 4.0 International (CC BY 4.0)</a>. Die Lizenz erlaubt auch kommerzielle Nutzung unter ihren Bedingungen. Sie gilt nur f\u00fcr diese Musikaufnahmen; weitere Spielinhalte erhalten dadurch keine andere Lizenz.</p><ul><li><b>Gregorian Chant</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600052" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Crusade</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100884" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Celtic Impulse</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100297" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Folk Round</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100357" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Drums of the Deep</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400021" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Five Armies</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100875" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>Gathering Darkness</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100849" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li><li><b>The Descent</b> \u2014 Kevin MacLeod (incompetech.com). <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200094" target="_blank" rel="noopener">Quelle</a>. MP3 neu kodiert mit 96 kbit/s; im Spiel wiederholt, ein-/ausgeblendet und in der Wiedergabelautstärke angeglichen.</li></ul><p>Bearbeitung f\u00fcr das Spiel: MP3-Kodierung mit 96 kbit/s, Schleifenwiedergabe und Lautst\u00e4rke\u00fcberg\u00e4nge. Keine Unterst\u00fctzung des Spiels durch den K\u00fcnstler wird behauptet.</p>';
  menu.append(p, credits);
})();
