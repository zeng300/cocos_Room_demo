import { _decorator, Component } from "cc";
import State from "db://assets/Base/State";
import { FSM_PARAMS_TYPE_ENUM, PARAMS_NAME_ENUM } from "db://assets/Enums";
const { ccclass, property } = _decorator;

type ParamsValueType = boolean | number;

export interface IparamsValue {
  type: FSM_PARAMS_TYPE_ENUM;
  value: ParamsValueType;
}

export const getInitParamsTrigger = () => {
  return {
    type: FSM_PARAMS_TYPE_ENUM.TRIGGER,
    value: false,
  };
};

@ccclass("PlayerStateMachine")
export class PlayerStateMachine extends Component {
  private _currentState: State = null;
  private _addaad: string = null;
  params: Map<string, IparamsValue> = new Map();
  stateMachines: Map<string, State>;

  get currentState() {
    return this._currentState;
  }

  set currentState(newState) {
    this._currentState = newState;
  }

  init() {
    this.initParams();
    this.initStateMachines();
  }

  initParams() {
    this.params.set(PARAMS_NAME_ENUM.IDLE, getInitParamsTrigger());

    this.params.set(PARAMS_NAME_ENUM.TURNLEFT, getInitParamsTrigger());
  }

  initStateMachines() {
    this.stateMachines.set(PARAMS_NAME_ENUM.IDLE,new State())
  }
}
