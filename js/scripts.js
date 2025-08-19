    const canvas = document.getElementById("simulacao");
    const ctx = canvas.getContext("2d");

    let particulas = [];
    let rodando = false;

    let T = document.getElementById("temperatura").value;
    let L = document.getElementById("lado").value;
    let N = 300;
    let m = 85;

    const tamanhoCanvasBase = 800;

    class Particula {
      constructor(x, y, vx, vy, cor) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.cor = cor;
        this.raio = 4;
      }

      mover() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < this.raio || this.x > canvas.width - this.raio) this.vx *= -1;
        if (this.y < this.raio || this.y > canvas.height - this.raio) this.vy *= -1;
      }

      desenhar() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.raio, 0, Math.PI * 2);
        ctx.fillStyle = this.cor;
        ctx.fill();
      }
    }

    function gerarCor() {
      const cores = ["#ff4c4c", "#ff9933", "#ffcc00", "#99cc00", "#33cc33"];
      return cores[Math.floor(Math.random() * cores.length)];
    }

    function criarParticulas(qtd) {
      particulas = [];
      for (let i = 0; i < qtd; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let cor = gerarCor();
        particulas.push(new Particula(x, y, (Math.random() - 0.5), (Math.random() - 0.5), cor));
      }
    }

    function atualizarParametros() {
    let oldWidth = canvas.width;
    let oldHeight = canvas.height;

    T = document.getElementById("temperatura").value;
    L = document.getElementById("lado").value;
    document.getElementById("valorT").innerText = T;
    document.getElementById("valorL").innerText = L;

    let novoTamanho = (L / 600) * tamanhoCanvasBase;
    canvas.width = novoTamanho;
    canvas.height = novoTamanho;

    let escalaX = canvas.width / oldWidth;
    let escalaY = canvas.height / oldHeight;

    particulas.forEach(p => {
        p.x *= escalaX;
        p.y *= escalaY;

        if (p.x < p.raio) p.x = p.raio;
        if (p.x > canvas.width - p.raio) p.x = canvas.width - p.raio;
        if (p.y < p.raio) p.y = p.raio;
        if (p.y > canvas.height - p.raio) p.y = canvas.height - p.raio;
    });

    let L_metros = L * 1e-9;
    let V = Math.pow(L_metros, 3);

    let k = 1.38e-23;
    let P = (N * k * T) / V;

    document.getElementById("pressao").innerText = P.toExponential(2);
    document.getElementById("volume").innerText = V.toExponential(2);
}

    function atualizarVelocidade() {
      let fator = (T / L) * 0.05;
      particulas.forEach(p => {
        p.vx += (Math.random() - 0.5) * fator;
        p.vy += (Math.random() - 0.5) * fator;

        if (p.vx > 3) p.vx = 3;
        if (p.vx < -3) p.vx = -3;
        if (p.vy > 3) p.vy = 3;
        if (p.vy < -3) p.vy = -3;
      });
    }

    function desenhar() {
      if (!rodando) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      atualizarParametros();
      atualizarVelocidade();

      particulas.forEach(p => {
        p.mover();
        p.desenhar();
      });

      requestAnimationFrame(desenhar);
    }

    function iniciar() {
      if (!rodando) {
        rodando = true;
        desenhar();
      }
    }

    function reiniciar() {
      rodando = false;
      criarParticulas(N);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    document.getElementById("temperatura").addEventListener("input", atualizarParametros);
    document.getElementById("lado").addEventListener("input", atualizarParametros);

    criarParticulas(N);