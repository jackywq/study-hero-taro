import { View, Text, Image } from "@tarojs/components";
import "./profile.scss";

export default function Profile() {
  return (
    <View className="container">
      <View className="header">
        <Image
          src="https://avatars.githubusercontent.com/u/0"
          style={{ width: 56, height: 56, borderRadius: 28 }}
        />
        <View>
          <Text>学习者</Text>
          <View className="badge">学习达人</View>
        </View>
      </View>
      <View className="card" style={{ marginTop: 16 }}>
        <Text>累计学习时长：120min</Text>
        <Text>累计闯关数：32次</Text>
        <Text>连续学习天数：12天</Text>
      </View>
    </View>
  );
}
