import son from '../assets/audio.mp3';

function LecteurSon() {
  return (
    <div className="bloc">
      <h3>Lecture audio</h3>
      <audio controls className="audio-player">
        <source src={son} type="audio/mpeg" />
        Votre navigateur ne supporte pas l'audio.
      </audio>
    </div>
  );
}

export default LecteurSon;