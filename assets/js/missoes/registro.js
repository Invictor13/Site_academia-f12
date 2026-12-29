// Academia F12 — registro de missões
// Para adicionar uma missão nova:
//   1. Crie assets/js/missoes/mNN-nome.js exportando o objeto da missão
//      (copie uma existente como molde; `montar(raiz, concluir)` é opcional,
//       para missões que se completam sozinhas ao detectar a ação).
//   2. Importe e adicione na lista abaixo, na ordem da trilha.
import m01 from "./m01-comentario.js";
import m02 from "./m02-preco.js";
import m03 from "./m03-foto.js";
import m04 from "./m04-botao.js";
import m05 from "./m05-oculto.js";
import m06 from "./m06-cookie.js";
import m07 from "./m07-localstorage.js";
import m08 from "./m08-network.js";
import m09 from "./m09-console.js";
import m10 from "./m10-base64.js";

export const MISSOES = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10];
