// DOM mínimo para as funções do script base que leem a página. Seletores: tag, #id, .classe, [a], [a="v"], [a*="v"], vírgula e descendente.
const simples = (el, seletor) => {
    const partes = seletor.match(/^[\w*]+|#[\w-]+|\.[\w-]+|\[[^\]]+\]/g);
    return partes.every(parte => {
        if (parte === "*") return true;
        if (parte[0] === "#") return el.getAttribute("id") === parte.slice(1);
        if (parte[0] === ".") return (el.getAttribute("class") || "").split(" ").includes(parte.slice(1));
        if (parte[0] !== "[") return el.tagName === parte.toUpperCase();
        const [, nome, operador, valor] = parte.match(/^\[([\w-]+)(?:(\*?=)"([^"]*)")?\]$/);
        const atual = el.getAttribute(nome);
        return atual !== null && (!operador || (operador === "=" ? atual === valor : atual.includes(valor)));
    });
};
const casa = (el, seletor) => seletor.split(",").some(opcao => {
    const cadeia = opcao.trim().split(/\s+/);
    if (!simples(el, cadeia.pop())) return false;
    for (let pai = el.parentElement; cadeia.length && pai; pai = pai.parentElement) if (simples(pai, cadeia.at(-1))) cadeia.pop();
    return !cadeia.length;
});

class Elemento {
    constructor(tag, atributos, filhos) {
        this.tagName = tag.toUpperCase();
        this.nodeType = 1;
        this.atributos = { ...atributos };
        this.parentElement = null;
        this.isConnected = true;
        this.cliques = 0;
        this.largura = 400;
        this.style = { setProperty: () => {} };
        this.filhos = filhos;
        for (const filho of filhos) if (filho instanceof Elemento) filho.parentElement = this;
    }
    get textContent() { return this.filhos.map(filho => filho instanceof Elemento ? filho.textContent : filho).join(""); }
    get alt() { return this.atributos.alt || ""; }
    get disabled() { return "disabled" in this.atributos; }
    get href() { return new URL(this.atributos.href, "https://www.instagram.com/").href; }
    getAttribute(nome) { return this.atributos[nome] ?? null; }
    setAttribute(nome, valor) { this.atributos[nome] = String(valor); }
    matches(seletor) { return casa(this, seletor); }
    closest(seletor) { return this.matches(seletor) ? this : this.parentElement?.closest(seletor) ?? null; }
    contains(outro) { return outro === this || Boolean(outro?.parentElement) && this.contains(outro.parentElement); }
    descendentes() { return this.filhos.filter(filho => filho instanceof Elemento).flatMap(filho => [filho, ...filho.descendentes()]); }
    querySelectorAll(seletor) { return this.descendentes().filter(el => el.matches(seletor)); }
    querySelector(seletor) { return this.querySelectorAll(seletor)[0] ?? null; }
    getClientRects() { return "hidden" in this.atributos ? [] : [{}]; }
    getBoundingClientRect() { return { width: this.largura }; }
    click() { this.cliques++; }
}

export const h = (tag, atributos = {}, ...filhos) => new Elemento(tag, atributos, filhos);
export const documento = (...filhos) => {
    const body = h("body", {}, ...filhos);
    return { body, querySelectorAll: seletor => body.querySelectorAll(seletor), querySelector: seletor => body.querySelector(seletor) };
};
