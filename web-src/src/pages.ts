import * as I from "./routes/index"; import * as S from "./routes/servicios"; import * as C from "./routes/como-funciona"; import * as Pr from "./routes/precios";
import * as G from "./routes/garantias"; import * as D from "./routes/datos"; import * as Q from "./routes/preguntas"; import * as N from "./routes/nosotros"; import * as A from "./routes/agendar"; import * as T from "./routes/gracias";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PAGES: Record<string, any> = { "/": I.Route, "/servicios": S.Route, "/como-funciona": C.Route, "/precios": Pr.Route, "/garantias": G.Route, "/datos": D.Route, "/preguntas": Q.Route, "/nosotros": N.Route, "/agendar": A.Route, "/gracias": T.Route };
