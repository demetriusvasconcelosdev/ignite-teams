import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  type Player = { group: string; name: string; team: string };
  const [players, set] = useList<Player>(),
    [group, pick] = useState(""),
    [name, write] = useState(""),
    [team, select] = useState("A");
  const visible = players.filter((p) => p.group === group && p.team === team);
  function add() {
    if (!name.trim() || !group.trim()) return;
    if (players.some((v) => v.group === group && v.name === name.trim()))
      return Alert.alert("Jogador já cadastrado");
    set([...players, { name: name.trim(), group, team }]);
    write("");
  }

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Ignite Teams
      </Text>
      <Field placeholder="Grupo" value={group} onChangeText={pick} />
      {Array.from(new Set(players.map((v) => v.group))).map((g) => (
        <Action key={g} title={g} onPress={() => pick(g)} />
      ))}
      <Action
        title={"Time " + team + " • trocar"}
        onPress={() => select(team === "A" ? "B" : "A")}
      />
      <Field value={name} onChangeText={write} placeholder="Jogador" />
      <Action title="Incluir jogador" onPress={add} />
      <Title>{visible.length} jogadores</Title>
      {visible.map((v) => (
        <Card key={v.name}>
          <Title>{v.name}</Title>
          <Action
            title="Remover"
            onPress={() => set(players.filter((x) => x !== v))}
          />
        </Card>
      ))}
    </ScrollView>
  );
}
