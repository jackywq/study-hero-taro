import { View, Text, Button } from "@tarojs/components";
import "./review.scss";

export default function Review() {
  const wrongs = [
    { q: "示例题目 3", correct: "选项B", explanation: "示例解析" },
    { q: "示例题目 7", correct: "选项D", explanation: "示例解析" },
  ];

  return (
    <View className="container">
      {wrongs.map((w, i) => (
        <View key={i} className="item">
          <Text>{w.q}</Text>
          <Text> 正确答案：{w.correct}</Text>
          <Text> 解析：{w.explanation}</Text>
          <Button style={{ marginTop: 8 }}>重新练习</Button>
        </View>
      ))}
    </View>
  );
}
