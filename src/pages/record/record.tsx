import { View, Text } from "@tarojs/components";
import "./record.scss";

export default function Record() {
  const records = [
    { topic: "AI基础", score: 8, duration: "18min", date: "2026-01-08" },
    { topic: "前端开发", score: 6, duration: "22min", date: "2026-01-07" },
  ];
  return (
    <View className="container">
      {records.map((r) => (
        <View key={r.date + r.topic} className="item">
          <Text>
            {r.date} · {r.topic}
          </Text>
          <Text>
            {" "}
            分数：{r.score} / 时长：{r.duration}
          </Text>
        </View>
      ))}
    </View>
  );
}
