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
import { useList } from "../infrastructure/storage";

import { Title, Card, Field, Action } from "./components";
import { hasPlayer } from "../domain/roster";
export default function App() {
  type Player = { group: string; name: string; team: string };
  const [players, set] = useList<Player>(),
    [group, pick] = useState(""),
    [name, write] = useState(""),
    [team, select] = useState("A");
  const visible = players.filter((p) => p.group === group && p.team === team);
  function add() {
    if (!name.trim() || !group.trim()) return;
    if (hasPlayer(players, group, name))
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
