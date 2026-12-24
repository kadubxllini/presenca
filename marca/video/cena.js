// Modelo do Presença. O movimento da marca é o visto: o quadradinho roxo se marca, cresce e vira o logo.
(() => {
  const { el, poe, titulo, ir, quique, mostra, mix } = PECAS;
  const FALTA = 2.03, LOGO = 4.07;
  const bola = [['#e4dfff', 760, -260, 180], ['#ebe9ff', 620, 640, 1420]].map(([c, d, x, y]) => el('', PECAS.palco, `left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:${c}`));
  const t1 = titulo(['Dá pra faltar', 'na *sexta?*'], { y: 300, tam: 134 });
  const t2 = titulo(['Dá. Ainda', 'sobram *3* *faltas.*'], { y: 300, tam: 118 });
  const cartao = el('', PECAS.palco, 'left:90px;top:660px;width:900px;height:740px;border-radius:44px;background:#fff');
  el('<b style="font-size:58px">Biologia</b><br><span style="font-size:38px;color:#77768a">Turma da manhã</span>', cartao, 'left:52px;top:46px;line-height:1.3;white-space:nowrap', 'corpo');
  const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], PASSO = 162;
  const visto = (cor, lado) => `<svg viewBox="0 0 100 100" width="${lado}" height="${lado}" style="display:block"><path d="M22 52 42 72 79 32" fill="none" stroke="${cor}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/></svg>`;
  const dias = DIAS.map((d, i) => {
    el(d, cartao, `left:${52 + i * PASSO}px;top:222px;width:148px;text-align:center;font-size:36px;font-weight:600;color:#5c5a6c`, 'corpo');
    el('', cartao, `left:${52 + i * PASSO}px;top:286px;width:148px;height:148px;border-radius:38px;background:var(--lavanda)`);
    const n = el(i < 4 ? visto('#fff', 148) : '<svg viewBox="0 0 100 100" width="148" height="148" style="display:block"><path d="M32 32 68 68M68 32 32 68" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/></svg>', cartao, `left:${52 + i * PASSO}px;top:286px;width:148px;height:148px;border-radius:38px;background:${i < 4 ? 'var(--roxo)' : 'var(--atencao)'}`);
    return { n, traco: n.querySelector('path'), ini: i < 4 ? 0.62 + i * 0.254 : FALTA };
  });
  el('Margem de faltas', cartao, 'left:52px;top:506px;font-size:38px;font-weight:600', 'corpo');
  const conta = el('', cartao, 'left:548px;top:506px;width:300px;text-align:right;font-size:38px;font-weight:700', 'corpo');
  const trilho = el('', cartao, 'left:52px;top:586px;width:796px;height:64px;border-radius:32px;background:var(--lavanda);overflow:hidden');
  const barra = el('', trilho, 'width:796px;height:64px;border-radius:32px;background:var(--roxo);transform-origin:0 50%');
  const marca = el(visto('#fff', 230), PECAS.palco, 'left:425px;top:650px;width:230px;height:230px;border-radius:70px;background:var(--roxo)');
  const nome = titulo(['presença'], { x: 40, y: 930, tam: 176, largura: 1000, alinha: 'center' });
  const assina = titulo(['Suas faltas sob controle.'], { x: 40, y: 1160, tam: 58, largura: 1000, alinha: 'center', classe: 'corpo' });
  dias.forEach((d) => MOTOR.marcar(d.ini, 'visto')); MOTOR.marcar(LOGO, 'logo');

  MOTOR.aCada((t) => {
    bola.forEach((b, i) => poe(b, { x: 30 * Math.sin(t * 0.9 + i * 2), y: 36 * Math.cos(t * 0.8 + i) }));
    t1.anima(t, 0.1, FALTA + 0.1); t2.anima(t, FALTA + 0.38, LOGO);
    const sai = ir(t, LOGO - 0.12, 0.34, 'entrada');
    poe(cartao, { y: 700 * (1 - ir(t, 0.12, 0.6)) + 1500 * sai, r: 4 * sai });
    dias.forEach((d) => { poe(d.n, { s: quique(t, d.ini, 0.42), o: t > d.ini ? 1 : 0 }); d.traco.style.strokeDashoffset = 1 - ir(t, d.ini + 0.08, 0.26, 'suave'); });
    const gasto = ir(t, FALTA + 0.25, 0.5, 'suave');
    barra.style.transform = `scaleX(${mix(0.8, 0.6, gasto) * ir(t, 0.55, 0.7)})`;
    conta.textContent = `restam ${gasto > 0.5 ? 3 : 4} de 5`;
    const j = quique(t, LOGO, 0.5); poe(marca, { s: j, r: -14 * (1 - j), o: t > LOGO ? 1 : 0 });
    marca.querySelector('path').style.strokeDashoffset = 1 - ir(t, LOGO + 0.16, 0.34, 'suave');
    nome.anima(t, LOGO + 0.3); assina.anima(t, LOGO + 0.6);
  });
})();
