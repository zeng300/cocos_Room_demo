import { _decorator, Component, Node } from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import Levels, { ILevel } from "db://assets/Levels";
import DataManager from "db://assets/Runtime/DataManager";
import EventManager from "db://assets/Runtime/EventManager";
import { PlayerManager } from "db://assets/Scripts/Player/PlayerManager";
import { TILE_HEIGHT, TILE_WIDTH } from "db://assets/Scripts/Tile/TileManager";
import { createUINode } from "../../Utils";
import { TileMapManager } from "../Tile/TileMapManager";
const { ccclass, property } = _decorator;

@ccclass("BattleManager")
export class BattleManager extends Component {
  level: ILevel;
  stage: Node;

  protected onLoad(): void {
    EventManager.Instance.on(EVENT_ENUM.NEXT_LEVEL, this.nextLevel, this);
  }

  protected onDestroy(): void {
    EventManager.Instance.off(EVENT_ENUM.NEXT_LEVEL, this.nextLevel);
  }

  start() {
    this.generateStage();
    this.initLevel();
  }

  initLevel() {
    const level = Levels[`level${DataManager.Instance.levelIndex}`];
    if (level) {
      this.clearLevel();
      this.level = level;

      DataManager.Instance.mapInfo = this.level.mapInfo;
      DataManager.Instance.mapRowCount = this.level.mapInfo.length || 0;
      DataManager.Instance.mapColumCount = this.level.mapInfo[0].length || 0;

      this.generateTileMap();
      this.generatePlayer();
    }
  }

  nextLevel() {
    DataManager.Instance.levelIndex++;
    this.initLevel();
  }

  clearLevel() {
    this.stage.destroyAllChildren();
    DataManager.Instance.reset();
  }

  update(deltaTime: number) {}

  generateStage() {
    this.stage = createUINode();
    this.stage.setParent(this.node);
  }

  generateTileMap() {
    const tileMap = createUINode();
    tileMap.setParent(this.stage);
    const tileMapManager = tileMap.addComponent(TileMapManager);
    tileMapManager.init();

    this.adaptPos();
  }

  generatePlayer() {
    const player = createUINode();
    player.setParent(this.stage);
    const playerManager = player.addComponent(PlayerManager);
    playerManager.init();
  }

  adaptPos() {
    const { mapRowCount, mapColumCount } = DataManager.Instance;

    const disX = (TILE_WIDTH * mapRowCount) / 2;
    const disY = (TILE_HEIGHT * mapColumCount) / 2 + 80;

    this.stage.setPosition(-disX, disY);
  }
}
