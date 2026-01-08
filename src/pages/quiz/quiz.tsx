import { View, Text, Button } from "@tarojs/components";
import Taro, { getCurrentInstance } from "@tarojs/taro";
import { useEffect, useMemo, useState } from "react";
import "./quiz.scss";

type QA = { q: string; options: string[]; answer: number; explanation: string };

function mockQuestions(count = 10): QA[] {
  return Array.from({ length: count }).map((_, i) => ({
    q: `示例题目 ${i + 1}: 选择正确的选项`,
    options: ["选项A", "选项B", "选项C", "选项D"],
    answer: Math.floor(Math.random() * 4),
    explanation: "AI解析示例：这是一个占位解析，实际由AI生成。",
  }));
}

export default function Quiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [list, setList] = useState<QA[]>([]);
  const [wrongIds, setWrongIds] = useState<number[]>([]);

  useEffect(() => {
    const params = getCurrentInstance()?.router?.params || ({} as any);
    const count = Number(params.count || 10);
    setList(mockQuestions(count));
  }, []);

  const cur = list[idx];
  const progress = useMemo(
    () => `${idx + 1}/${list.length}`,
    [idx, list.length]
  );

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === cur.answer) setCorrectCount((c) => c + 1);
    else setWrongIds((w) => [...w, idx]);
  };

  const next = () => {
    if (idx + 1 >= list.length) {
      const url = `/pages/result/result?score=${correctCount}&total=${
        list.length
      }&wrongs=${encodeURIComponent(JSON.stringify(wrongIds))}`;
      Taro.redirectTo({ url });
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
  };

  if (!cur)
    return (
      <View className="container">
        <Text>加载题目...</Text>
      </View>
    );

  return (
    <View className="container">
      <Text>进度：{progress}</Text>
      <View className="question-card card">
        <Text style={{ fontSize: 18, fontWeight: 600 }}>{cur.q}</Text>
      </View>
      <View className="options">
        {cur.options.map((op, i) => {
          const checked = selected === i;
          const isCorrect = selected !== null && i === cur.answer;
          const isWrong = checked && !isCorrect;
          return (
            <View
              key={op}
              className={`option ${isCorrect ? "correct" : ""} ${
                isWrong ? "wrong" : ""
              }`}
              onClick={() => choose(i)}
            >
              <Text>{op}</Text>
            </View>
          );
        })}
      </View>
      {selected !== null && selected !== cur.answer && (
        <View className="card" style={{ marginTop: 12 }}>
          <Text>AI解析</Text>
          <Text>{cur.explanation}</Text>
        </View>
      )}
      <View className="footer">
        <Button onClick={next} className="primary-btn">
          {idx + 1 >= list.length ? "查看成绩" : "下一题"}
        </Button>
      </View>
    </View>
  );
}
