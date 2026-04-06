import ListeTaches from '../components/ListeTaches';
import ListeCourses from '../components/ListeCourses';
import Notifications from '../components/Notifications';
import LogoSite from '../components/LogoSite';
import LecteurSon from '../components/LecteurSon';
import Galerie from '../components/Galerie';

function Accueil() {
  const courses = ['Lait', 'Pain', 'Pommes', 'Fromage'];

  return (
    <div className="page-card">
      <h2>Bienvenue sur la page d'accueil</h2>

      <LogoSite />
      <LecteurSon />
      <Notifications />
      <ListeTaches />

      <div className="bloc">
        <h3>Ma liste de courses</h3>
        <ListeCourses articles={courses} />
      </div>

      <div className="bloc">
        <h3>Galerie d'images</h3>
        <Galerie />
      </div>
    </div>
  );
}

export default Accueil;