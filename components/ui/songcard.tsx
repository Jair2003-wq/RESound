import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import Feather from '@expo/vector-icons/Feather';

interface Props {
    title: string;
    artist: string;
    image: any;
    liked?: boolean;
    onPress?: () => void;
}

export default function SongCard({
    title,
    artist,
    image,
    liked = false,
    onPress
}: Props) {

    return (

        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.85}
            onPress={onPress}
        >

            <Image
                source={image}
                style={styles.image}
            />

            <View style={styles.info}>

                <Text
                    style={styles.title}
                    numberOfLines={1}
                >
                    {title}
                </Text>

                <Text
                    style={styles.artist}
                    numberOfLines={1}
                >
                    {artist}
                </Text>

            </View>

            <TouchableOpacity>

                <Feather
                    name={liked ? "heart" : "heart"}
                    size={22}
                    color={liked ? "#ff2e63" : "black"}
/>
            </TouchableOpacity>

        </TouchableOpacity>

    )

}

const styles = StyleSheet.create({

    container: {
        width: '100%',
        height: 80,
        backgroundColor: '#ffffff',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 14,
        elevation: 3,
    },

    image: {
        width: 58,
        height: 58,
        borderRadius: 12,
    },

    info: {
        flex: 1,
        marginLeft: 14,
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
    },

    artist: {
        fontSize: 13,
        color: 'gray',
        marginTop: 2,
    }

});