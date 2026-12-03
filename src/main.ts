import './styles/tokens.css';
import './styles/app.css';
import { COLLECTION } from './data/collection';
import { mountMuseumApp } from './ui/app';

const root = document.getElementById('app');
if (root) {
  mountMuseumApp(root, COLLECTION);
}
