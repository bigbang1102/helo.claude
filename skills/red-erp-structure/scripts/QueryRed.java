// Read-only query tool for red2 (MySQL). Refuses anything that is not SELECT/SHOW/DESCRIBE.
// Credentials come from env vars (never hardcode): RED_DB_URL (jdbc:mysql://host:3306/red2), RED_DB_USER, RED_DB_PASS
// Usage: javac QueryRed.java && java -cp ".:<mysql-connector-j.jar>" QueryRed in.sql out.tsv [UTF-8|TIS620]
//   (Git Bash on Windows: classpath separator is ':'; mysql-connector-j is in wildfly-30.0.0.Final/modules/com/mysql/main/)
import java.sql.*; import java.io.*; import java.nio.file.*;
public class QueryRed {
  public static void main(String[] a) throws Exception {
    String sql = new String(Files.readAllBytes(Paths.get(a[0])), "UTF-8");
    String enc = a.length > 2 ? a[2] : "UTF-8";
    String url = System.getenv("RED_DB_URL"), user = System.getenv("RED_DB_USER"), pass = System.getenv("RED_DB_PASS");
    if (url == null || user == null || pass == null) throw new IllegalStateException("set RED_DB_URL / RED_DB_USER / RED_DB_PASS (values in the private environment.md — see skill red-erp-environment)");
    PrintStream out = new PrintStream(new FileOutputStream(a[1]), true, "UTF-8");
    Connection c = DriverManager.getConnection(url + (url.contains("?") ? "&" : "?") + "useSSL=false&allowPublicKeyRetrieval=true&useUnicode=true&characterEncoding=" + enc, user, pass);
    c.setReadOnly(true);
    Statement st = c.createStatement();
    for (String one : sql.split(";\\s*\\n")) {
      one = one.trim(); if (one.isEmpty()) continue;
      String u = one.toUpperCase();
      if (!(u.startsWith("SELECT") || u.startsWith("SHOW") || u.startsWith("DESCRIBE"))) { out.println("REFUSED non-read: " + one); continue; }
      out.println("### " + one.replaceAll("\\s+", " "));
      ResultSet rs = st.executeQuery(one); ResultSetMetaData md = rs.getMetaData(); int n = md.getColumnCount();
      StringBuilder h = new StringBuilder(); for (int i = 1; i <= n; i++) { if (i > 1) h.append('\t'); h.append(md.getColumnLabel(i)); } out.println(h);
      int r = 0; while (rs.next()) { r++; StringBuilder b = new StringBuilder(); for (int i = 1; i <= n; i++) { if (i > 1) b.append('\t'); String v = rs.getString(i); b.append(v == null ? "" : v.replace('\t', ' ').replace('\n', ' ').replace('\r', ' ')); } out.println(b); }
      out.println("---ROWS: " + r); rs.close();
    }
    c.close(); out.close();
  }
}
