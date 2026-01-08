import { View, Text, Button } from "@tarojs/components";
import Taro, { getCurrentInstance } from "@tarojs/taro";
import { useEffect, useState } from "react";
import "./result.scss";

export default function Result() {
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const params = getCurrentInstance()?.router?.params || ({} as any);
    setScore(Number(params.score || 0));
    setTotal(Number(params.total || 0));
  }, []);

  const accuracy = total ? Math.round((score / total) * 100) : 0;

  const toRecord = () => {
    Taro.switchTab({ url: "/pages/record/record" });
  };

  const toReview = () => {
    Taro.navigateTo({ url: "/pages/review/review" });
  };

  return (
    <View className="container">
      <View className="card">
        <Text className="score">
          得分：{score}/{total}
        </Text>
        <Text>正确率：{accuracy}%</Text>
      </View>
      <View style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <Button className="primary-btn" onClick={toRecord}>
          查看记录
        </Button>
        <Button onClick={toReview}>错题回顾</Button>
      </View>
    </View>
  );
}
