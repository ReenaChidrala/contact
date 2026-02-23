import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";

const tab = ['All', 'Admin', 'Manager'];

export function TabBar({activeTab, setActiveTab}: {activeTab: string; setActiveTab: (tab: string) => void}) {
     
    return (<View style={styles.maneContener}>
        <View style={styles.Contener}>
            {
                tab.map((item, index) => (
                    <TouchableOpacity key={index} style={[styles.tabs, activeTab === item && styles.Texttab]} onPress={() => setActiveTab(item)}>
                        <Text style={[styles.tabText, activeTab === item && styles.ActivtabText]}>
                            {item}
                        </Text>
                    </TouchableOpacity>
                ))
            }
        </View>
    </View>

    )

}

const styles = StyleSheet.create({

    maneContener: {
        flexDirection: 'row',
        alignContent: 'center',
        paddingHorizontal: 12,
        gap: 10,
    },

    Contener: {
        flexDirection: 'row',
        flex: 1,
        backgroundColor: '#e0d5d5',
        borderRadius: 25,
        padding: 4,

    },

    tabs: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        borderRadius: 20,
    },

    Texttab: {
        backgroundColor:'#E6F2FF',
        borderWidth: 1,
        borderColor: '#007AFF'
    },

    tabText:{
        fontSize:14,
        color:'#888',
        fontWeight:"500"
    },

    ActivtabText:{
        color:'#4a8cd2'
    }
});
