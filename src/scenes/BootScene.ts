import Phaser from 'phaser';import {load} from '../state';
export class BootScene extends Phaser.Scene{constructor(){super('Boot')}create(){load();this.scene.start('Intro')}}
