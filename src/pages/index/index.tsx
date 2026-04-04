import {
  View,
  Text,
  Input,
  RadioGroup,
  Radio,
  Button,
} from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState } from "react";
import "./index.scss";

export default function Index() {
  const [topic, setTopic] = useState("AI基础");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    "easy",
  );

  const topics = ["AI基础", "前端开发", "数据结构", "操作系统"];
  const stats = [
    { label: "今日时长", value: "25min" },
    { label: "累计闯关", value: "18次" },
    { label: "连续天数", value: "5天" },
  ];

  const start = () => {
    const url = `/pages/topic-set/topic-set?topic=${encodeURIComponent(
      topic,
    )}&difficulty=${difficulty}`;
    Taro.navigateTo({ url });
  };

  return (
    <View className="container">
      <Text className="section-title">主题推荐</Text>
      <View className="topics">
        {topics.map((t) => (
          <View key={t} className="topic-card" onClick={() => setTopic(t)}>
            <Text>{t}</Text>
          </View>
        ))}
      </View>

      <Text className="section-title">学习统计</Text>
      <View className="stats">
        {stats.map((s) => (
          <View key={s.label} className="card">
            <Text>{s.label}</Text>
            <Text style={{ fontSize: 20, fontWeight: 600 }}>{s.value}</Text>
          </View>
        ))}
      </View>

      <View className="quick-start card">
        <Text className="section-title">快速开始</Text>
        <Input
          value={topic}
          onInput={(e) => setTopic(String(e.detail.value))}
          placeholder="输入学习主题"
        />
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
        <Button className="primary-btn" onClick={start}>
          开始学习
        </Button>
      </View>
    </View>
  );
}
