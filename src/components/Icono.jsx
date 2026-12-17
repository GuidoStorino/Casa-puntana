import {
  Trees, Car, Snowflake, Wifi, CookingPot, WashingMachine, Laptop, Tv, BedDouble, ShowerHead, ShieldCheck,
} from 'lucide-react';

const ICONOS = {
  jardin: Trees,
  auto: Car,
  aire: Snowflake,
  wifi: Wifi,
  cocina: CookingPot,
  lavarropas: WashingMachine,
  trabajo: Laptop,
  tv: Tv,
  cama: BedDouble,
  bano: ShowerHead,
  alarma: ShieldCheck,
};

export default function Icono({ nombre, size = 22 }) {
  const Componente = ICONOS[nombre] ?? Trees;
  return <Componente size={size} strokeWidth={1.75} aria-hidden="true" />;
}
