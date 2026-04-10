//Importe de slot desde expo-router,el slot es el espacio desde donde
//se renderizan las pantalla activa
import { Slot } from "expo-router";

//Layout raiz del app, va a envolver todas las rutas demtro de app/
export default function RootLayout() {
  return <Slot />;
}

