import React, {useState} from "react";
import {View, Text, TextInput, Button} from 'react-native';
import {Picker} from "@react-native-picker/picker";
import {datasource} from "./Data.js";

const Add = ({navigation}) => {
    const [letter, setLetter] = useState("");
    const [type, setType] = useState("Vowels");

    return (
        <View style={{marginTop: 40}}>
            <Text>Letter:</Text>
            <TextInput maxLength={1} placeholder='Letter' style={{borderWidth: 1}}
                       onChangeText={(text) => setLetter(text)}/>
            <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
                <Picker.Item label="Vowels" value="Vowels"/>
                <Picker.Item label="Consonants" value="Consonants"/>
            </Picker>
            <Button title="Submit" onPress={() => {
                const indexnum = type === "Vowels" ? 0 : 1;
                datasource[indexnum].data.push({key: letter});
                navigation.navigate("Home");
            }}/>
        </View>
    );
};
export default Add;