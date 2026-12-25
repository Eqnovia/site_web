import { HeroReel } from '../components/HeroReel';
import { Clients } from '../sections/home/Clients';
import { Difference } from '../sections/home/Difference';
import { Figures } from '../sections/home/Figures';
import { Film } from '../sections/home/Film';
import { Jobs } from '../sections/home/Jobs';
import { References } from '../sections/home/References';
import { SolarStorage } from '../sections/home/SolarStorage';
import { Who } from '../sections/home/Who';

export const Home = () => (
  <>
    <HeroReel />
    <Figures />
    <Clients />
    <Jobs />
    <Film />
    <Who />
    <References />
    <SolarStorage />
    <Difference />
  </>
);
