import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { IntroScene } from './scenes/IntroScene';
import { VillageScene } from './scenes/VillageScene';
import { ActivityScene } from './scenes/ActivityScene';
import { FinaleScene } from './scenes/FinaleScene';

const config: Phaser.Types.Core.GameConfig={type:Phaser.AUTO,parent:'app',backgroundColor:'#092f2a',scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH,width:1280,height:720},physics:{default:'arcade',arcade:{gravity:{y:900},debug:false}},scene:[BootScene,IntroScene,VillageScene,ActivityScene,FinaleScene]};
new Phaser.Game(config);
