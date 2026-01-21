//console.log("hello world");
$(document).ready(function () {
  let rows = 4,
    columns = 4;
  let pieces = createPieces(true);
  // console.log(pieces);
  $("#puzzleContainer").html(pieces);
  $("#btnStart").click(function () {
    let pieces = $("#puzzleContainer div");
    pieces.each(function () {
      let leftPosition = Math.floor(Math.random() * 290 + 0) + "px";
      let topPosition = Math.floor(Math.random() * 290 + 0) + "px";
      $(this).addClass("draggablePieces").css({
        position: "absolute",
        left: leftPosition,
        top: topPosition,
      });
      $("#pieceContainer").append($(this));
    });
    let emptyPiece = createPieces(false);
    $("#puzzleContainer").html(emptyPiece);
    $(this).hide();
    $("#btnReset").show();
    dragDrop();
  });
  $("#btnReset").click(function () {
    let newPieces = createPieces(true);
    $("#puzzleContainer").html(newPieces);
    $(this).hide();
    $("#btnStart").show();
    $("#pieceContainer").empty();
  });
  function createPieces(withImage) {
    let pieces = "";
    for (let i = 0, top = 0, order = 0; i < rows; i++, top -= 100) {
      for (let j = 0, left = 0; j < columns; j++, left -= 100, order++) {
        if (withImage) {
          pieces += `<div style="background-position: ${left}px ${top}px;" class= "piece"data-order="${order}"></div>`;
        } else {
          pieces += `<div style="background-image:none" class= "piece dropP"></div>`;
        }
      }
    }
    return pieces;
  }
  function checkPuzzleSolved() {
    if ($("#puzzleContainer .droppedPiece").length != 16) {
      return false;
    }
    for (let k = 0; k < 16; k++) {
      let item = $("#puzzleContainer .droppedPiece:eq(" + k + ")");
      let order = item.data("order");
      if (k != order) {
        $("#pieceContainer").text(`Wrong! Try Again!`);
        return false;
      }
    }
    $("#pieceContainer").text(`Congrats! You Won ♥`);
    return true;
  }
  function dragDrop() {
    $(".draggablePieces").draggable({
      revert: "invalid",
      start: function () {
        if ($(this).hasClass("droppedPiece")) {
          $(this).removeClass("droppedPiece");
          $(this).parent().removeClass("piecePresent");
        }
      },
    });

    $(".dropP").droppable({
      hoverClass: "ui-state-highlight",
      accept: function () {
        return !$(this).hasClass("piecePresent");
      },
      drop: function (event, ui) {
        let draggableElement = ui.draggable;
        let droppedOn = $(this);
        droppedOn.addClass("piecePresent");
        $(draggableElement)
          .addClass("droppedPiece")
          .css({
            top: 0,
            left: 0,
            position: "relative",
          })
          .appendTo(droppedOn);
        checkPuzzleSolved();
      },
    });
  }
});
