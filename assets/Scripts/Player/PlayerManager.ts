import { _decorator, animation, Animation, AnimationClip, Component, Sprite, SpriteFrame, UITransform } from "cc";
import { CONTROLLER_ENUM, EVENT_ENUM } from "db://assets/Enums";
import EventManager from "db://assets/Runtime/EventManager";
import ResourceManager from "db://assets/Runtime/ResourceManager";
import { TILE_HEIGHT, TILE_WIDTH } from "db://assets/Scripts/Tile/TileManager";

const { ccclass, property } = _decorator;

const ANIMATION_SPEED = 1 / 8;
@ccclass("PlayerManager")
export class PlayerManager extends Component {
  x = 0;
  y = 0;
  targetX = 0;
  targetY = 0;
  private readonly speed = 1 / 10;

  async init() {
    await this.render();

    EventManager.Instance.on(EVENT_ENUM.PLAYER_CTRL, this.move, this);
  }
  protected update(dt: number): void {
    this.updateXY();
    this.node.setPosition(this.x * TILE_WIDTH - TILE_WIDTH * 1.5, -this.y * TILE_HEIGHT + TILE_HEIGHT * 1.5);
  }

  updateXY() {
    if (this.targetX < this.x) {
      this.x -= this.speed;
    } else if (this.targetX > this.x) {
      this.x += this.speed;
    }

    if (this.targetY < this.y) {
      this.y -= this.speed;
    } else if (this.targetY > this.y) {
      this.y += this.speed;
    }

    if (Math.abs(this.targetX - this.x) <= 0.1 && Math.abs(this.targetY - this.y) <= 0.1) {
      this.x = this.targetX;
      this.y = this.targetY;
    }
  }

  move(inputDirection: CONTROLLER_ENUM) {
    if (inputDirection === CONTROLLER_ENUM.TOP) {
      this.targetY -= 1;
    } else if (inputDirection === CONTROLLER_ENUM.BOTTOM) {
      this.targetY += 1;
    } else if (inputDirection === CONTROLLER_ENUM.LEFT) {
      this.targetX -= 1;
    } else if (inputDirection === CONTROLLER_ENUM.RIGHT) {
      this.targetX += 1;
    }
  }

  async render() {
    const sprite = this.addComponent(Sprite);
    sprite.sizeMode = Sprite.SizeMode.CUSTOM;

    const transform = this.getComponent(UITransform);
    transform.setContentSize(TILE_WIDTH * 4, TILE_HEIGHT * 4);

    try {
      const spriteFrames = await ResourceManager.Instance.loadDir("texture/player/idle/top");

      if (spriteFrames.length === 0) {
        console.warn("PlayerManager: 未加载到任何精灵帧");
        return;
      }

      const animationComponent = this.addComponent(Animation);
      // 创建动画剪辑容器，设置 duration（总时长）
      const animationClip = new AnimationClip();
      // 创建轨道，决定产生什么类型的值（数值/向量/对象等）
      const track = new animation.ObjectTrack();
      // 指定轨道路径，告诉动画系统“修改谁的哪个属性”
      track.path = new animation.TrackPath().toComponent(Sprite).toProperty("spriteFrame");
      const frames: Array<[number, SpriteFrame]> = spriteFrames.map((item, index) => [ANIMATION_SPEED * index, item]);
      // 给通道写入关键帧数据（时间点 + 属性值）
      track.channel.curve.assignSorted(frames);

      // 最后将轨道添加到动画剪辑以应用将轨道添加到剪辑，然后交给 `Animation` 组件播放
      animationClip.addTrack(track);

      animationClip.duration = frames.length * ANIMATION_SPEED; // 整个动画剪辑的周期
      animationClip.wrapMode = AnimationClip.WrapMode.Loop;
      animationComponent.defaultClip = animationClip;
      animationComponent.playOnLoad = true;
      animationComponent.play();
    } catch (error) {
      // console.log('11111111111111')
      console.error("PlayerManager: 加载玩家资源失败", error);
    }
  }
}
