import { NODE_TYPE } from '../constants/nodes';
import {
  InputNode,
  OutputNode,
  LLMNode,
  TextNode,
  FilterNode,
  TransformNode,
  APINode,
  ConditionNode,
  DelayNode,
  MergeNode,
} from '../nodes';

export const nodeTypes = {
  [NODE_TYPE.INPUT]: InputNode,
  [NODE_TYPE.LLM]: LLMNode,
  [NODE_TYPE.OUTPUT]: OutputNode,
  [NODE_TYPE.TEXT]: TextNode,
  [NODE_TYPE.FILTER]: FilterNode,
  [NODE_TYPE.TRANSFORM]: TransformNode,
  [NODE_TYPE.API]: APINode,
  [NODE_TYPE.CONDITION]: ConditionNode,
  [NODE_TYPE.DELAY]: DelayNode,
  [NODE_TYPE.MERGE]: MergeNode,
};
