<!DOCTYPE HTML>
<html>
  <head>
  <title>Тест</title>
  <meta charset="utf-8">
</head>
  <body>
    <table width="500" border="1">
      <caption>Інформація, отримана з файлу:</caption>
    <?php
      $file_handler = fopen("info.csv","r");
      if (!$file_handler) {
        echo("Неможливо відкрити файл"); //die()
      }
      else {
        $file_line = fgets($file_handler);
        while ($file_line != "") {
          echo "<tr>";
          $sliced_line = str_getcsv($file_line, ";");
          for ($i=0; $i<count($sliced_line); $i++) {
            echo "<td> {$sliced_line[$i]} </td>";
          }
          echo "</tr>";
          $file_line = fgets($file_handler);
        }
      }
    ?>
    </table>
  </body>
</html>
