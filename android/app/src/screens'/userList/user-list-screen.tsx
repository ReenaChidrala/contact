
import { SafeAreaView } from "react-native-safe-area-context";

import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { TabBar } from "../../commponet/tab-bar-commponent";

type RootStackParamList = {
  userDetail: undefined;
  userList: undefined;
};

const DATA = [
    { letter: 'B', name: 'Barbara Streider', role: 'Admin' },
    { letter: 'B', name: 'Brad Herman', role: 'Manager', },
    { letter: 'C', name: 'Camille Cummerata' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Admin' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'C', name: 'Cecil Boyle IV', role: 'Manager' },
    { letter: 'D', name: 'Decil Boyle IV', role: 'Admin' },
];





export const UserScreen = () => {
const navigation = useNavigation<NavigationProp<RootStackParamList>>();
const [activeTab, setActiveTab] = useState("All");
const filterdata=activeTab==="All"? DATA : DATA.filter((Item)=>Item.role===activeTab)
 


    return (
        <SafeAreaView style={{ flex: 1 }}>
<TabBar activeTab={activeTab} setActiveTab={setActiveTab} />

            <FlatList


                contentContainerStyle={styles.container}
                data={filterdata}
                keyExtractor={(item, index) => item.letter + index}
                renderItem={({ item, index }) => (
                    <>
                        {index === 0 || DATA[index - 1].letter != item.letter ? (
                            <Text style={styles.headletter}>{item.letter}</Text>
                        ) : null}
                        
                  
                        <View style={styles.listconatiner}>
                            <View style={styles.sublist}>
                                <View style={styles.letter}><Text >{item.letter}</Text></View>
                                <Text style={{ fontSize: 18 }}>{item.name}</Text>
                            </View>

                            <View>
                                {item.role === "Admin" ? (
                                    <Text style={{ fontSize: 18 }}>{item.role}</Text>
                                ):null }
                            </View>
                        </View>


                    </>

                )}


            />
            
            <TouchableOpacity style={styles.fab}  >
                {/* <PlusIcon color="white" size={28} /> */}
                <Text style={{fontSize:40,color:'#fff'}}>+</Text>

            </TouchableOpacity>
            <TouchableOpacity style={styles.fab} onPress={()=>navigation.navigate('userDetail')} >
                {/* <PlusIcon color="white" size={28} /> */}
                <Text style={{fontSize:40,color:'#fff'}}>button</Text>
                
            </TouchableOpacity>

        </SafeAreaView>



    );
};


const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    listconatiner: {
        
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#737373',


    },
    headletter: {
        fontWeight: 600,
        alignItems: 'center',
        fontSize: 20,
        marginTop: 10,
    },
    sublist: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,



    }, letter: {
        backgroundColor: 'lightblue',
        padding: 14,
        color: 'blue',
        borderRadius: 10,
        fontSize: 18,
        paddingHorizontal: 16,
        paddingVertical: 12,
        justifyContent: 'center',
        alignItems: 'center',

    },
    fab: {
        position: "absolute",
        bottom: 20,
        right: 20,
        backgroundColor: "#2563eb",
        width: 60,
        height: 60,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5, // Android shadow
    },


})