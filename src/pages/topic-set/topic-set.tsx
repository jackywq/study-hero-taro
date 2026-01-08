import {
  View,
  Text,
  Input,
  Slider,
  RadioGroup,
  Radio,
  Button,
} from "@tarojs/components";
import Taro, { getCurrentInstance } from "@tarojs/taro";
import { useEffect, useState } from "react";
import "./topic-set.scss";

export default function TopicSet() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    "easy"
  );
  const [count, setCount] = useState(10);

  useEffect(() => {
    const params = getCurrentInstance()?.router?.params || ({} as any);
    if (params.topic) setTopic(decodeURIComponent(params.topic));
    if (params.difficulty) setDifficulty(params.difficulty as any);
  }, []);

  const startQuiz = () => {
    const url = `/pages/quiz/quiz?topic=${encodeURIComponent(
      topic
    )}&difficulty=${difficulty}&count=${count}`;
    Taro.navigateTo({ url });
  };

  return (
    <View className="container">
      <View className="row">
        <Text>主题输入</Text>
        <Input
          value={topic}
          onInput={(e) => setTopic(String(e.detail.value))}
          placeholder="请输入学习主题"
        />
      </View>
      <View className="row">
        <Text>难度选择</Text>
        <RadioGroup onChange={(e) => setDifficulty(e.detail.value as any)}>
          <Radio value="easy" checked={difficulty === "easy"}>
            简单
          </Radio>
          <Radio value="medium" checked={difficulty === "medium"}>
            中等
          </Radio>
          <Radio value="hard" checked={difficulty === "hard"}>
            困难
          </Radio>
        </RadioGroup>
      </View>
      <View className="row">
        <Text>知识点数量（5-20）</Text>
        <Slider
          min={5}
          max={20}
          step={1}
          value={count}
          showValue
          onChanging={(e) => setCount(e.detail.value)}
        />
      </View>
      <Button className="primary-btn" onClick={startQuiz}>
        生成问答并开始
      </Button>
    </View>
  );
}
