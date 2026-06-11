import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useThemeCustom } from '@/components/context/themecontext';
import Feather from '@expo/vector-icons/Feather';

interface Props {
    title: string;
    artist: string;
    image: any;
    liked?: boolean;
    onPress?: () => void;
    onLike?:()=> void;

    showAddButton?:boolean;
    onAdd?: ()=> void;
    added?:boolean;
}

export default function SongCard({
    title,
    artist,
    image,
    liked = false,
    onPress,
    onLike,
    showAddButton,
    onAdd,
    added,
}: Props) {
    const{theme}=useThemeCustom();

    return (

        <TouchableOpacity
            style={[styles.container,{backgroundColor:theme.card,borderColor:theme.border}]}
            activeOpacity={0.85}
            onPress={onPress}
        >

            <Image
                source={image}
                style={styles.image}
            />

            <View style={[styles.info,{borderColor:theme.border}]}>

                <Text
                    style={[styles.title,{color:theme.text}]}
                    numberOfLines={1}
                >
                    {title}
                </Text>

                <Text
                    style={[styles.artist,{color:theme.text}]}
                    numberOfLines={1}
                >
                    {artist}
                </Text>

            </View>
            {showAddButton ? (
                <TouchableOpacity onPress={onAdd}
                disabled={added}>
                    <Feather
                    name={added ? "check-circle": "plus-circle"}
                    size={24}
                    color={added ? "#22c55e": theme.text}
                    
                    />
                </TouchableOpacity>



            ):(

            <TouchableOpacity onPress={onLike}>

                <Feather
                    name="heart"
                    size={22}
                    color={liked ? "#ff2e63" : theme.text}/>
            </TouchableOpacity>
            )}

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
        borderWidth:2,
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