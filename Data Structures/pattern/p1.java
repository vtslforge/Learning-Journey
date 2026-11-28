package pattern;

public class p1 {
    public static void main(String[] args) {
        for (int row = 1; row <= 5; row++) {
            // for every row run the col
            for (int col = 1; col <= row; col++) {
                System.out.print("* ");
            }
            System.out.print("\n");
        }

    }
}

// * 
// * * 
// * * * 
// * * * * 
// * * * * * 