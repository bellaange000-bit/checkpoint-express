// Autorise les requêtes du lundi au vendredi, de 9h à 17h (heure du serveur)
function isOpen(date) {
  const day = date.getDay(); // 0 = dimanche, 6 = samedi
  const hour = date.getHours();
  return day >= 1 && day <= 5 && hour >= 9 && hour < 17;
}

function workingHours(req, res, next) {
  if (isOpen(new Date())) return next();
  res.status(503).send(
    '<meta charset="utf-8"><h1>Site fermé</h1><p>Disponible du lundi au vendredi, de 9h à 17h.</p>'
  );
}

module.exports = { workingHours, isOpen };
