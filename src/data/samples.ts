/** Every sample was run with lynxc, and `out` is what it printed. */
export const samples = [
  {
    name: "Null safety", text: "A type can't be null unless you add a ?. After you check it, the compiler remembers.", out: "COUNTESS\nno nickname",
    src: `string? findNickname(string name)
{
    return name == "Ada" ? "Countess" : null;
}

void main()
{
    string? nickname = findNickname("Ada");

    if (nickname != null)
    {
        println(nickname.toUpperCase());
    }

    println(findNickname("Steve") ?? "no nickname");
}`,
  },
  {
    name: "Structs", text: "Values, not references. Assigning one copies it, so changing the copy leaves the original alone.", out: "Vector2 { x: 1.0, y: 2.0 }\nVector2 { x: 9.0, y: 2.0 }",
    src: `struct Vector2
{
    double x;
    double y;
}

void main()
{
    Vector2 start = Vector2 { x: 1.0, y: 2.0 };
    Vector2 end = start;
    end.x = 9.0;

    println(start);
    println(end);
}`,
  },
  {
    name: "Exhaustive switch", text: "Leave out a case and it won't compile. Cases never fall through.", out: "EAST",
    src: `enum Direction { NORTH, EAST, SOUTH, WEST }

Direction turnRight(Direction facing)
{
    return switch (facing)
    {
        case NORTH -> Direction.EAST;
        case EAST -> Direction.SOUTH;
        case SOUTH -> Direction.WEST;
        case WEST -> Direction.NORTH;
    };
}

void main()
{
    println(turnRight(Direction.NORTH).name());
}`,
  },
  {
    name: "Async and await", text: "Start several tasks, then await them. Event loops are part of the language's core.", out: "Total: 8",
    src: `async Task<integer> price(string item)
{
    return item == "tea" ? 3 : 5;
}

async Task<void> main()
{
    Task<integer> tea = price("tea");
    Task<integer> cake = price("cake");

    println("Total: " + (await tea + await cake));
}`,
  },
  {
    name: "Modules and lambdas", text: "Import by name, from the standard library, a package or a file.", out: "[Grace, Linus]",
    src: `import { List } from "lynx:collections";

void main()
{
    List<string> names = new List<>();
    names.add("Ada");
    names.add("Grace");
    names.add("Linus");

    List<string> longer = names.filter(name -> name.length() > 3);
    println(longer);
}`,
  },
];
